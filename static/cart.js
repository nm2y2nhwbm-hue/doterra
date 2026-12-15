/**
 * 雫之洞悉 · 返魂堂 · 全站購物車與商品邏輯 (cart.js)
 */
(function() {
  'use strict';

  const STORAGE_KEY = 'modern_oil_cart';

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUrl(url) {
    if (!url) return 'images/logo-emblem.png';
    const clean = String(url).trim();
    if (/^(https?:\/\/|\/|images\/)/i.test(clean)) {
      return clean.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    return 'images/logo-emblem.png';
  }

  // 購物車資料管理
  const CartStore = {
    get() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        console.error('[Cart] 讀取購物車失敗', e);
        return [];
      }
    },
    save(items) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        window.dispatchEvent(new CustomEvent('cart:updated', { detail: { items } }));
      } catch (e) {
        console.error('[Cart] 儲存購物車失敗', e);
      }
    },
    add(product, qty = 1) {
      const items = this.get();
      const existing = items.find(i => String(i.id) === String(product.id));
      if (existing) {
        existing.qty = Math.max(1, (existing.qty || 1) + qty);
      } else {
        items.push({
          id: String(product.id),
          name: product.name || '調息香氣選品',
          price: Number(product.price) || 0,
          capacity: product.capacity || '',
          pillar: product.pillar || '',
          image: product.image || 'images/logo-emblem.png',
          qty: Math.max(1, qty)
        });
      }
      this.save(items);
      showToast(`已將「${product.name}」加入調息清單`);
      triggerCartBounce();
    },
    remove(id) {
      let items = this.get();
      items = items.filter(i => String(i.id) !== String(id));
      this.save(items);
    },
    updateQty(id, delta) {
      const items = this.get();
      const item = items.find(i => String(i.id) === String(id));
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        this.remove(id);
      } else {
        this.save(items);
      }
    },
    clear() {
      this.save([]);
    },
    count() {
      return this.get().reduce((sum, i) => sum + (i.qty || 1), 0);
    },
    total() {
      return this.get().reduce((sum, i) => sum + ((i.price || 0) * (i.qty || 1)), 0);
    }
  };

  // Toast 提示通知
  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'cart-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  // 建立抽屜與懸浮按鈕 DOM
  let floatBtn, drawerEl, backdropEl, badgeEl, listEl, totalEl, checkoutBtn;

  function triggerCartBounce() {
    if (floatBtn && floatBtn.classList) {
      floatBtn.classList.remove('bounce');
      if (typeof floatBtn.offsetWidth !== 'undefined') {
        void floatBtn.offsetWidth;
      }
      floatBtn.classList.add('bounce');
      setTimeout(() => {
        if (floatBtn && floatBtn.classList) floatBtn.classList.remove('bounce');
      }, 700);
    }
    if (badgeEl && badgeEl.classList) {
      badgeEl.classList.remove('pop');
      if (typeof badgeEl.offsetWidth !== 'undefined') {
        void badgeEl.offsetWidth;
      }
      badgeEl.classList.add('pop');
      setTimeout(() => {
        if (badgeEl && badgeEl.classList) badgeEl.classList.remove('pop');
      }, 400);
    }
  }

  const RENDER_API_BASE = 'https://doterra-73pv.onrender.com';

  function isLocalHostname(hostname) {
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
  }

  function resolvePaymentEndpoints() {
    const customBase = (typeof window !== 'undefined' && window.MODERN_OIL_API_BASE)
      ? String(window.MODERN_OIL_API_BASE).replace(/\/+$/, '')
      : '';
    if (customBase) {
      return [`${customBase}/api/payments/create`];
    }

    const loc = (typeof window !== 'undefined' && window.location) ? window.location : {};
    const protocol = loc.protocol || '';
    const hostname = loc.hostname || '';
    const origin = loc.origin || '';

    if (protocol === 'file:') {
      return ['http://127.0.0.1:5000/api/payments/create', 'http://127.0.0.1:5001/api/payments/create'];
    }

    if (isLocalHostname(hostname)) {
      const candidates = [];
      if (origin && origin !== 'null') {
        candidates.push(`${origin}/api/payments/create`);
      }
      const hostPrefix = `http://${hostname}`;
      ['5000', '5001'].forEach(port => {
        const url = `${hostPrefix}:${port}/api/payments/create`;
        if (!candidates.includes(url)) candidates.push(url);
      });
      return candidates;
    }

    if (origin === RENDER_API_BASE) {
      return ['/api/payments/create'];
    }
    return [`${RENDER_API_BASE}/api/payments/create`];
  }

  function buildLinePayPayload(items, options) {
    const loc = (typeof window !== 'undefined' && window.location) ? window.location : {};
    const origin = (loc.origin && loc.origin !== 'null' && /^https?:\/\//i.test(loc.origin)) ? loc.origin : '';
    const cancelUrl = (loc.href && /^https?:\/\//i.test(loc.href)) ? loc.href : '';

    return {
      customer: {
        name: '線上貴賓',
        phone: '0900-000-000',
        note: (options && options.note) || '由官方購物車 LINE Pay 發起'
      },
      items: items.map(i => ({
        id: i.id,
        name: i.name,
        qty: i.qty,
        price: i.price
      })),
      provider: 'linepay',
      frontend_origin: origin || undefined,
      client_back_url: cancelUrl || undefined
    };
  }

  async function postCreatePayment(payload) {
    const fetchFn = (typeof window !== 'undefined' && typeof window.fetch === 'function')
      ? window.fetch.bind(window)
      : (typeof fetch === 'function' ? fetch : null);
    if (!fetchFn) {
      throw new Error('NO_FETCH');
    }

    const endpoints = resolvePaymentEndpoints();
    let lastError = null;

    for (const endpoint of endpoints) {
      try {
        const res = await fetchFn(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        // 本地靜態伺服器 (http.server) 對 POST 會回 404 或 501，自動嘗試下一個本地 Flask 候選端點
        if (res.status === 404 || res.status === 501) {
          lastError = new Error(`HTTP ${res.status} at ${endpoint}`);
          continue;
        }

        const data = await res.json();
        return { ok: res.ok, data };
      } catch (err) {
        lastError = err;
      }
    }

    throw lastError || new Error('PAYMENT_ENDPOINT_UNREACHABLE');
  }

  // LINE Pay 日式款待過渡畫面（Hospitality Transition Screen）
  function getLoadingModalMarkup() {
    return `
      <div class="linepay-transition-spinner"></div>
      <div class="linepay-transition-brand">MODERN OIL ORACLE</div>
      <div class="linepay-transition-title">正在為您連線至 LINE Pay 安全收銀台</div>
      <div class="linepay-transition-subtitle">LINE Pay 官方安全傳輸加密 ‧ 為您妥善保存選品</div>
      <div class="linepay-transition-badge">🟢 [LINE Pay Sandbox 測試沙盒環境]</div>
    `;
  }

  function showTransitionScreen() {
    let screen = document.getElementById('linepay-transition-screen');
    if (!screen) {
      screen = document.createElement('div');
      screen.id = 'linepay-transition-screen';
      screen.className = 'linepay-transition-overlay';
      screen.innerHTML = `<div class="linepay-transition-modal">${getLoadingModalMarkup()}</div>`;
      document.body.appendChild(screen);
    } else {
      const modal = screen.querySelector('.linepay-transition-modal');
      if (modal) modal.innerHTML = getLoadingModalMarkup();
    }
    screen.classList.add('active');
    console.log('[LINE Pay Sandbox 測試沙盒環境] 正在連線至 LINE Pay 安全收銀台...');
  }

  function showMockSandboxModal(data) {
    const screen = document.getElementById('linepay-transition-screen');
    if (!screen) return;
    const modal = screen.querySelector('.linepay-transition-modal');
    if (!modal) return;

    const payment = data.payment || {};
    const confirmUrl = sanitizeUrl(payment.confirm_url || payment.action_url);
    const sandboxUrl = sanitizeUrl(payment.action_url);
    const safeOrderId = escapeHtml(data.order_id || '');
    const amountText = Number(data.amount || 0).toLocaleString();

    modal.innerHTML = `
      <div class="linepay-transition-brand">MODERN OIL ORACLE</div>
      <div class="linepay-transition-badge">🟢 [LINE Pay Sandbox 模擬沙盒環境]</div>
      <div class="linepay-transition-title" style="margin-top:14px;">已建立 LINE Pay 沙盒測試訂單</div>
      <div class="linepay-transition-subtitle">
        訂單編號：<strong>${safeOrderId}</strong><br>
        應付總額：<strong>NT$ ${amountText}</strong><br>
        <span style="font-size:0.78rem;opacity:0.85;">本機未配置真實 LINE Pay 特店密鑰，可先模擬授權完成確認扣款流程，或檢視產生的沙盒授權網址。</span>
      </div>
      <div class="linepay-transition-actions">
        <a href="${confirmUrl}" class="linepay-mock-primary" id="linepay-mock-confirm-btn">🟢 模擬 LINE Pay 授權完成（Confirm）</a>
        <a href="${sandboxUrl}" target="_blank" rel="noopener noreferrer" class="linepay-mock-secondary">開啟 LINE Pay Sandbox 網址 ↗</a>
        <button type="button" class="linepay-mock-cancel" id="linepay-mock-cancel-btn">返回繼續挑選</button>
      </div>
    `;
    const cancelBtn = modal.querySelector('#linepay-mock-cancel-btn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', hideTransitionScreen);
    }
  }

  function hideTransitionScreen() {
    const screen = document.getElementById('linepay-transition-screen');
    if (screen) {
      screen.classList.remove('active');
    }
  }

  function checkoutWithLinePay(options = {}) {
    const items = CartStore.get();
    if (!items || items.length === 0) return Promise.resolve(false);

    const loc = (typeof window !== 'undefined' && window.location) ? window.location : null;
    const fallbackHref = (options && options.fallbackHref) || (checkoutBtn && checkoutBtn.href) || 'booking.html';

    showTransitionScreen();
    const payload = buildLinePayPayload(items, options);

    return postCreatePayment(payload)
      .then(({ data }) => {
        if (data && data.success && data.payment && data.payment.action_url) {
          try {
            if (typeof sessionStorage !== 'undefined') {
              sessionStorage.setItem('modern_oil_pending_order', JSON.stringify({
                order_id: data.order_id,
                amount: data.amount,
                created_at: new Date().toISOString()
              }));
            }
          } catch (e) {}

          if (data.payment.is_mock && data.payment.confirm_url) {
            setTimeout(() => showMockSandboxModal(data), 650);
          } else {
            setTimeout(() => {
              if (loc) loc.href = data.payment.action_url;
            }, 900); // 800ms ~ 1200ms 日式款待呼吸感
          }
          return true;
        }

        hideTransitionScreen();
        if (typeof alert === 'function') {
          alert((data && data.message) || '連線 LINE Pay 收銀台未竟，請稍候重試');
        }
        return false;
      })
      .catch(err => {
        console.error('[Cart LINE Pay] 連線異常', err);
        hideTransitionScreen();
        if (loc) loc.href = fallbackHref;
        return false;
      });
  }

  function initUI() {
    // 1. 懸浮按鈕
    floatBtn = document.createElement('button');
    floatBtn.className = 'floating-cart-btn';
    floatBtn.setAttribute('type', 'button');
    floatBtn.setAttribute('aria-label', '查看調息購物清單');
    floatBtn.innerHTML = `
      <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      <span class="cart-badge-count" id="cart-badge">0</span>
    `;
    document.body.appendChild(floatBtn);
    badgeEl = floatBtn.querySelector('#cart-badge');

    // 2. 遮罩
    backdropEl = document.createElement('div');
    backdropEl.className = 'cart-backdrop';
    document.body.appendChild(backdropEl);

    // 3. 抽屜面板
    drawerEl = document.createElement('div');
    drawerEl.className = 'cart-drawer';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-modal', 'true');
    drawerEl.setAttribute('aria-label', '調息購物清單');
    drawerEl.innerHTML = `
      <div class="cart-drawer-header">
        <div class="cart-drawer-title">
          <span>💧</span>
          <span>調息選品清單</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <a href="cart.html" class="cart-fullscreen-link" title="展開全頁專屬管理面板" style="color: var(--forest-deep, #253B2F); text-decoration: none; font-size: 11px; padding: 3px 8px; border-radius: 4px; border: 1px solid var(--gold-border, rgba(184, 145, 46, 0.3)); background: var(--paper, #F8F4EC); display: inline-flex; align-items: center; gap: 3px; font-weight: 600;">
            <span>⛶ 全頁管理</span>
          </a>
          <button type="button" class="cart-close-btn" id="cart-close-btn" aria-label="關閉清單">✕</button>
        </div>
      </div>
      <div class="cart-drawer-body" id="cart-items-container"></div>
      <div class="cart-drawer-footer">
        <div class="cart-summary-row">
          <span class="cart-summary-label">合計金額</span>
          <span class="cart-total-amount" id="cart-total-amount">NT$ 0</span>
        </div>
        <div class="cart-shipping-tip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
          <span>全館調息禮盒享日式款待包裝與專人體驗安排</span>
        </div>
        <a href="booking.html" class="cart-checkout-btn" id="cart-checkout-btn">
          <span>🟢 LINE Pay 一鍵安全結帳</span>
          <span>→</span>
        </a>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
          <a href="cart.html" style="font-size: 12px; color: var(--forest, #355343); text-decoration: none; display: inline-flex; align-items: center; gap: 4px; font-weight: 600;">
            <span>⛶ 展開全頁專屬管理面板 ↗</span>
          </a>
          <button type="button" class="cart-clear-link" id="cart-clear-btn" style="width: auto; margin-top: 0;">清空所有選品</button>
        </div>
      </div>
    `;
    document.body.appendChild(drawerEl);

    listEl = drawerEl.querySelector('#cart-items-container');
    totalEl = drawerEl.querySelector('#cart-total-amount');
    checkoutBtn = drawerEl.querySelector('#cart-checkout-btn');

    // 事件監聽
    floatBtn.addEventListener('click', openDrawer);
    backdropEl.addEventListener('click', closeDrawer);
    drawerEl.querySelector('#cart-close-btn').addEventListener('click', closeDrawer);
    drawerEl.querySelector('#cart-clear-btn').addEventListener('click', () => {
      if (confirm('確定清空調息購物清單嗎？')) {
        CartStore.clear();
      }
    });

    // 🟢 LINE Pay 一鍵安全結帳點擊事件（款待過渡畫面與沙盒發起）
    checkoutBtn.addEventListener('click', (e) => {
      const items = CartStore.get();
      if (!items || items.length === 0) return;

      // 若在 Node 測試環境或無 fetch 支援時，維持原生 href 行為
      const hasFetch = (typeof window !== 'undefined' && typeof window.fetch === 'function') || typeof fetch === 'function';
      if (!hasFetch) return;

      e.preventDefault();
      checkoutWithLinePay({
        note: '由官方購物車抽屜 LINE Pay 發起',
        fallbackHref: checkoutBtn.href
      });
    });

    // 鍵盤 Escape 關閉
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerEl.classList.contains('open')) {
        closeDrawer();
      }
    });

    // 行動版向右輕滑關閉抽屜手勢 (Swipe-to-Dismiss)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchDiffX = 0;

    drawerEl.addEventListener('touchstart', (e) => {
      if (!drawerEl.classList.contains('open') || !e.touches || !e.touches[0]) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchDiffX = 0;
    }, { passive: true });

    drawerEl.addEventListener('touchmove', (e) => {
      if (!drawerEl.classList.contains('open') || !e.touches || !e.touches[0]) return;
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const dx = currentX - touchStartX;
      const dy = Math.abs(currentY - touchStartY);
      if (dx > 0 && dx > dy) {
        touchDiffX = dx;
      }
    }, { passive: true });

    drawerEl.addEventListener('touchend', () => {
      if (touchDiffX > 60) {
        closeDrawer();
      }
      touchDiffX = 0;
    }, { passive: true });

    // 導覽列若有 .nav-cart-btn 也一併綁定
    document.querySelectorAll('.nav-cart-link').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer();
      });
    });

    renderUI();
  }

  function openDrawer() {
    renderUI();
    drawerEl.classList.add('open');
    backdropEl.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawerEl.classList.remove('open');
    backdropEl.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderUI() {
    const items = CartStore.get();
    const count = CartStore.count();
    const total = CartStore.total();

    // 更新角標
    if (badgeEl) {
      badgeEl.textContent = count;
      if (count > 0) {
        badgeEl.classList.add('show');
      } else {
        badgeEl.classList.remove('show');
      }
    }

    // 更新導覽列角標（若有）
    document.querySelectorAll('.nav-cart-count').forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-block' : 'none';
    });

    // 更新總金額
    if (totalEl) {
      totalEl.textContent = `NT$ ${total.toLocaleString()}`;
    }

    // 更新結帳連結（帶參數至 booking.html）
    if (checkoutBtn) {
      if (items.length > 0) {
        const itemNames = items.map(i => `${i.name}×${i.qty}`).join('、');
        checkoutBtn.href = `booking.html?concern=${encodeURIComponent('購買調息禮盒')}&note=${encodeURIComponent('選購商品：' + itemNames + ' (總額 NT$ ' + total.toLocaleString() + ')')}`;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.pointerEvents = 'auto';
      } else {
        checkoutBtn.href = 'booking.html';
        checkoutBtn.style.opacity = '0.6';
        checkoutBtn.style.pointerEvents = 'none';
      }
    }

    // 渲染清單
    if (!listEl) return;
    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon-wrap">
            <svg class="cart-zen-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor">
              <ellipse cx="32" cy="46" rx="22" ry="7" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.4"/>
              <ellipse cx="32" cy="46" rx="14" ry="4.5" stroke-width="1.4" opacity="0.6"/>
              <path d="M32 14 C32 14 20 30 20 38 C20 44.6 25.4 50 32 50 C38.6 50 44 44.6 44 38 C44 30 32 14 32 14 Z" stroke-width="1.8" fill="rgba(184,145,46,0.06)"/>
              <circle cx="32" cy="36" r="3" fill="var(--gold-accent, #C5A059)" opacity="0.75"/>
            </svg>
          </div>
          <div class="cart-empty-haiku">「風止香在 · 靜待直覺」</div>
          <div class="cart-empty-title">目前尚未挑選調息逸品</div>
          <div class="cart-empty-sub">給心靈片刻留白，讓直覺指引卡帶您探索當下所需的神聖香氣。</div>
          <a class="home-cta primary cart-empty-cta" href="cards.html" onclick="window.ModernOilCart.close()">
            <span>🔮 線上直覺抽卡指引</span>
          </a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = items.map(item => {
      const id = escapeHtml(item.id || '');
      const name = escapeHtml(item.name || '調息選品');
      const img = sanitizeUrl(item.image);
      const pillar = escapeHtml(item.pillar || '');
      const capacity = escapeHtml(item.capacity || '');
      const price = Number(item.price) || 0;
      const qty = Math.max(1, Number(item.qty) || 1);
      const subtotal = (price * qty).toLocaleString();

      return `
      <div class="cart-item-card" data-id="${id}">
        <img class="cart-item-thumb" src="${img}" alt="${name}">
        <div class="cart-item-info">
          <div class="cart-item-title-row">
            <div>
              <div class="cart-item-name">${name}</div>
              ${pillar ? `<div class="cart-item-pillar">${pillar}</div>` : ''}
              ${capacity ? `<div style="font-size:11px;color:#8E867E;">${capacity}</div>` : ''}
            </div>
            <button type="button" class="cart-item-del" data-action="del" aria-label="移除品項">✕</button>
          </div>
          <div class="cart-item-price-row">
            <span class="cart-item-price">NT$ ${subtotal}</span>
            <div class="cart-qty-ctrl">
              <button type="button" class="cart-qty-btn" data-action="minus" aria-label="減少數量">-</button>
              <span class="cart-qty-val">${qty}</span>
              <button type="button" class="cart-qty-btn" data-action="plus" aria-label="增加數量">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
    }).join('');

    // 綁定加減與刪除事件
    listEl.querySelectorAll('.cart-item-card').forEach(card => {
      const id = card.dataset.id;
      card.querySelector('[data-action="minus"]').addEventListener('click', () => CartStore.updateQty(id, -1));
      card.querySelector('[data-action="plus"]').addEventListener('click', () => CartStore.updateQty(id, 1));
      card.querySelector('[data-action="del"]').addEventListener('click', () => CartStore.remove(id));
    });
  }

  // 監聽更新事件
  window.addEventListener('cart:updated', renderUI);

  // 全域暴露 API
  window.ModernOilCart = {
    add: (prod, qty) => CartStore.add(prod, qty),
    remove: (id) => CartStore.remove(id),
    updateQty: (id, delta) => CartStore.updateQty(id, delta),
    clear: () => CartStore.clear(),
    open: openDrawer,
    close: closeDrawer,
    getItems: () => CartStore.get(),
    getCount: () => CartStore.count(),
    getTotal: () => CartStore.total(),
    resolvePaymentEndpoints: resolvePaymentEndpoints,
    checkoutWithLinePay: checkoutWithLinePay
  };

  // 全域監聽「加入購物車」按鈕點擊：任何帶有 data-cart-item 屬性的按鈕
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-cart]');
    if (!btn) return;
    e.preventDefault();
    try {
      const dataStr = btn.getAttribute('data-cart-item');
      if (dataStr) {
        const prod = JSON.parse(dataStr);
        CartStore.add(prod, 1);
      }
    } catch (err) {
      console.error('[Cart] 解析商品資訊失敗', err);
    }
  });

  // DOM 載入後初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();