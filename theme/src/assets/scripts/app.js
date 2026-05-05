/**
 * Tajawwal — theme entry script.
 *
 * Twilight ships `salla` as a global. We listen for the SDK ready event, then
 * wire up the theme-specific interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    initCouponCopy();
    initProductTabs();
    initHeroSlider();
});

// Twilight SDK lifecycle
if (typeof salla !== 'undefined') {
    salla.onReady(() => {
        // Optimistic cart UX, etc.
        salla.event.on('cart::item.added', () => {
            // Animate cart badge — hook into Salla's salla-cart-summary.
        });
    });
}

/* ---------- coupon copy ---------- */
function initCouponCopy() {
    document.querySelectorAll('[data-copy-coupon]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const codeEl = btn.parentElement.querySelector('[data-coupon-code]');
            if (!codeEl) return;
            const code = codeEl.dataset.couponCode || codeEl.textContent.trim();
            navigator.clipboard.writeText(code).then(() => {
                const original = btn.textContent;
                btn.textContent = '✓';
                setTimeout(() => { btn.textContent = original; }, 1400);
            });
        });
    });
}

/* ---------- product tabs ---------- */
function initProductTabs() {
    const root = document.querySelector('[data-tabs]');
    if (!root) return;
    const tabs = root.querySelectorAll('[role="tab"]');
    const panels = root.querySelectorAll('[role="tabpanel"]');

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            tabs.forEach(t => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
            panels.forEach(p => {
                p.hidden = p.dataset.panel !== target;
            });
        });
    });
}

/* ---------- hero slider (auto-advance every 6s) ---------- */
function initHeroSlider() {
    const stack = document.querySelector('.hero-stack');
    if (!stack) return;
    const cards = stack.querySelectorAll('.country-card');
    if (cards.length < 2) return;

    let active = 0;
    setInterval(() => {
        cards[active].classList.remove('is-active');
        active = (active + 1) % cards.length;
        cards[active].classList.add('is-active');
    }, 6000);
}
