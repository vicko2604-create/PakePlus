window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});(function () {
  'use strict';

  // 1. Dominios de publicidad y rastreo más comunes (estilo listas de uBlock)
  const blockedDomains = [
    'doubleclick.net',
    'googlesyndication.com',
    'googleadservices.com',
    'google-analytics.com',
    'googletagmanager.com',
    'adnxs.com',
    'adsafeprotected.com',
    'amazon-adsystem.com',
    'taboola.com',
    'outbrain.com',
    'criteo.com',
    'pubmatic.com',
    'rubiconproject.com',
    'openx.net',
    'scorecardresearch.com',
    'https://facebook.com',
    'connect.facebook.net'
  ];

  const isBlockedUrl = (url) => {
    if (!url || typeof url !== 'string') return false;
    return blockedDomains.some((domain) => url.includes(domain));
  };

  // 2. Interceptar peticiones fetch() y XMLHttpRequest
  const originalFetch = window.fetch;
  window.fetch = function (...args) {
    const url = typeof args[0] === 'string' ? args[0] : args[0]?.url;
    if (isBlockedUrl(url)) {
      return Promise.resolve(new Response('', { status: 204, statusText: 'Blocked' }));
    }
    return originalFetch.apply(this, args);
  };

  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    if (isBlockedUrl(url)) {
      this._isBlocked = true;
    }
    return originalOpen.apply(this, [method, url, ...rest]);
  };

  const originalSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function (...args) {
    if (this._isBlocked) return;
    return originalSend.apply(this, args);
  };

  // 3. Filtrado cosmético (CSS) para ocultar banners y espacios vacíos
  const cosmeticSelectors = [
    '[id*="google_ads"]',
    '[id*="ad-container"]',
    '[id*="ad_banner"]',
    '[class*="adsbygoogle"]',
    '[class*="ad-banner"]',
    '[class*="sponsored-content"]',
    '[data-ad-slot]',
    '[data-google-query-id]',
    'iframe[src*="doubleclick"]',
    'iframe[src*="googlesyndication"]',
    'ins.adsbygoogle'
  ];

  const injectCosmeticStyles = () => {
    const style = document.createElement('style');
    style.textContent = `${cosmeticSelectors.join(', ')} { display: none !important; visibility: hidden !important; height: 0 !important; width: 0 !important; }`;
    (document.head || document.documentElement).appendChild(style);
  };

  // 4. Eliminar scripts e iframes que se carguen dinámicamente
  const cleanDOM = () => {
    document.querySelectorAll('script, iframe, img').forEach((el) => {
      if (isBlockedUrl(el.src)) {
        el.remove();
      }
    });
  };

  // Ejecutar al iniciar y observar cambios en la página (ideal para SPAs)
  injectCosmeticStyles();
  window.addEventListener('DOMContentLoaded', cleanDOM);

  const observer = new MutationObserver(() => {
    cleanDOM();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
