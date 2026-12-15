# -*- coding: utf-8 -*-
"""
Agent 2 負責範圍：後端 API 路由藍圖 (api/routes.py)
包含健康檢查、精油與指示卡資料查詢、抽卡紀錄、體驗碼交接等核心端點。
"""
import os
import urllib.parse
from flask import Blueprint, request, jsonify, Response, redirect
from core import database_manager as db
from core import draw_logger
from core import experience_handoff
from core import payment_manager
from core import keep_warm

api_bp = Blueprint('api', __name__)

# 啟動日式「間（Ma）」冷啟動預暖保溫守護 Daemon
keep_warm.start_keep_warm()



def _no_store_json(payload, status=200):
    response = jsonify(payload)
    response.status_code = status
    response.headers['Cache-Control'] = 'no-store'
    response.headers['Pragma'] = 'no-cache'
    return response


def _handoff_error_response(error):
    return _no_store_json({
        "persisted": False,
        "error": error.public_message,
    }, error.status_code)


def _request_client_ip():
    # 支援 Cloudflare、反向代理與 Render 轉發標頭
    for header in ('CF-Connecting-IP', 'X-Real-IP', 'X-Forwarded-For'):
        forwarded = request.headers.get(header, '')
        if forwarded:
            client_ip = forwarded.split(',', 1)[0].strip()
            if client_ip:
                return client_ip[:64]
    return (request.remote_addr or '')[:64]


@api_bp.route("/health", methods=['GET'])
def health():
    """後端伺服器存活與健康檢查端點。"""
    try:
        oils_count = len(db.fetch_oils_data())
    except Exception:
        oils_count = 0
    env = os.environ.get('ENVIRONMENT', 'production' if not os.environ.get('FLASK_DEBUG') else 'development')
    return jsonify({
        "status": "ok",
        "service": "modern-oil-oracle-api",
        "version": "2.3.0",
        "environment": env,
        "catalog_items": oils_count,
    })


@api_bp.route("/api/keep-warm", methods=['GET'])
def api_keep_warm():
    """日式「間（Ma）」心跳探測與保溫狀態端點。"""
    status = keep_warm.get_warm_status()
    return _no_store_json(status, 200)



@api_bp.route("/api/oils", methods=['GET'])
def api_oils():
    """回傳 131 款精油自然醫學資料庫（含容量與建議零售價）。"""
    return jsonify(db.fetch_oils_data())


@api_bp.route("/api/indicators", methods=['GET'])
def api_indicators():
    """回傳 12 款指示卡資料庫。"""
    return jsonify(db.fetch_indicator_cards())


@api_bp.route("/api/log-draw", methods=['POST'])
def api_log_draw():
    """記錄抽卡事件（模式、抽中卡片與使用者資訊）。"""
    data = request.get_json(silent=True) or {}
    ok = draw_logger.log_draw(
        user_id=data.get('user_id', ''),
        display_name=data.get('display_name', ''),
        mode=data.get('mode', ''),
        card_names=data.get('cards', []),
    )
    return jsonify({"success": ok})


@api_bp.route("/api/draws/health", methods=['GET'])
def api_draws_health():
    """抽卡交接服務健康探測。"""
    payload, status = experience_handoff.get_readiness()
    return _no_store_json(payload, status)


@api_bp.route("/api/draws", methods=['POST'])
def api_create_draw():
    """建立抽卡紀錄並派發短效 Opaque Handoff Token。"""
    data = request.get_json(silent=True) or {}
    try:
        fingerprint = experience_handoff.build_request_fingerprint(
            _request_client_ip(),
            request.headers.get('User-Agent', ''),
        )
        result = experience_handoff.create_draw(data, fingerprint)
        return _no_store_json(result)
    except experience_handoff.HandoffError as error:
        return _handoff_error_response(error)


@api_bp.route("/api/draws/redeem", methods=['POST'])
@api_bp.route("/api/exchange-token", methods=['POST'])
@api_bp.route("/api/verify-draw", methods=['POST'])
def api_redeem_draw():
    """LINE 用戶兌換並解鎖體驗碼（支援 /api/draws/redeem, /api/exchange-token, /api/verify-draw）。"""
    data = request.get_json(silent=True) or {}
    if isinstance(data, dict) and "token" in data and "handoff_token" not in data:
        data["handoff_token"] = data["token"]
    try:
        result = experience_handoff.redeem_draw(data)
        return _no_store_json(result)
    except experience_handoff.HandoffError as error:
        return _handoff_error_response(error)


# =========================================================================
# 💳 第三方金流（綠界 ECPay / LINE Pay）API 路由
# =========================================================================

@api_bp.route("/api/payments/create", methods=['POST'])
def api_create_payment():
    """建立付款訂單（LINE Pay v3 測試沙盒，強制伺服器端重算金額防偽）"""
    data = request.get_json(silent=True) or {}
    try:
        client_ip = _request_client_ip()
        result = payment_manager.create_payment_order(
            data,
            client_ip=client_ip,
            server_base_url=request.host_url.rstrip("/"),
        )
        return _no_store_json(result, 201)
    except payment_manager.PaymentValidationError as error:
        return _no_store_json(error.to_dict(), error.status_code)
    except Exception as e:
        return _no_store_json({
            "success": False,
            "code": "INTERNAL_SERVER_ERROR",
            "message": "伺服器內部暫時無法處理您的請求，請稍候重試",
            "guidance": "若問題持續，請連繫返魂堂客服人員。",
            "error": "伺服器內部錯誤"
        }, 500)


@api_bp.route("/api/payments/linepay/confirm", methods=['GET', 'POST'])
def api_linepay_confirm():
    """LINE Pay 授權完成回調與確認扣款端點 (Confirm API)"""
    transaction_id = request.args.get("transactionId")
    order_id = request.args.get("orderId")
    amount = request.args.get("amount")
    frontend_origin = request.args.get("frontend_origin")

    if request.method == 'POST':
        json_data = request.get_json(silent=True) or {}
        transaction_id = json_data.get("transactionId") or transaction_id
        order_id = json_data.get("orderId") or order_id
        amount = json_data.get("amount") or amount
        frontend_origin = json_data.get("frontend_origin") or frontend_origin

    frontend_url = payment_manager.resolve_safe_frontend_origin(frontend_origin)

    try:
        result = payment_manager.process_linepay_confirm(transaction_id, order_id=order_id, amount=amount)
        # 若為 API 調用或請求 JSON，直接回傳 JSON
        if request.headers.get("Accept", "").startswith("application/json") or request.is_json or request.args.get("format") == "json":
            return _no_store_json(result, 200)

        # 否則導向前端預約成功/致謝頁面
        redirect_url = f"{frontend_url}/booking.html?payment=success&order_id={urllib.parse.quote(str(result['order_id']))}"
        return redirect(redirect_url, code=302)
    except payment_manager.PaymentValidationError as error:
        if request.headers.get("Accept", "").startswith("application/json") or request.is_json or request.args.get("format") == "json":
            return _no_store_json(error.to_dict(), error.status_code)
        return redirect(f"{frontend_url}/booking.html?payment=failed&error={urllib.parse.quote(error.message)}", code=302)
    except Exception as e:
        return _no_store_json({
            "success": False,
            "code": "INTERNAL_SERVER_ERROR",
            "message": "處理 LINE Pay 扣款確認時發生內部錯誤",
            "error": str(e)
        }, 500)



@api_bp.route("/api/payments/ecpay/callback", methods=['POST'])
def api_ecpay_callback():
    """綠界 ECPay 異步背景通知回調（Server-to-Server）"""
    form_data = request.form.to_dict()
    if not form_data:
        form_data = request.get_json(silent=True) or {}
    try:
        response_text = payment_manager.process_ecpay_callback(form_data)
        return Response(response_text, mimetype='text/plain')
    except (payment_manager.PaymentSignatureError, payment_manager.PaymentValidationError) as error:
        return f"0|{error.message}", 400
    except Exception as e:
        return "0|Internal Error", 500


@api_bp.route("/api/payments/status/<order_id>", methods=['GET'])
def api_payment_status(order_id):
    """查詢訂單付款狀態"""
    status_info = payment_manager.get_order_status(order_id)
    if not status_info:
        return _no_store_json({"success": False, "error": "查無此訂單"}, 404)
    return _no_store_json({"success": True, "order": status_info})
