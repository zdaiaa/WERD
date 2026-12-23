(() => {
  const nav = document.querySelector('.werd-global-nav');
  if (!nav) return;
  const home = nav.querySelector('[data-werd-destination="home"]');
  const carrier = document.getElementById('wealthx-overview-link') || home;
  const srPublishedLocales = {"en-us":"en-US","zh-hans":"zh-Hans","zh-hant":"zh-Hant","ja":"ja","ko":"ko","de-de":"de-DE","es-es":"es-ES","fr-fr":"fr-FR","it":"it","nl-nl":"nl-NL","pt-br":"pt-BR","sv":"sv","cs":"cs","da":"da","fi":"fi","hi":"hi","id":"id","ms":"ms","no":"no","pl":"pl","pt-pt":"pt-PT","ro":"ro","th":"th","tr":"tr","vi":"vi","en":"en-US","en-au":"en-US","en-ca":"en-US","en-gb":"en-US","zh":"zh-Hans","zh-cn":"zh-Hans","zh-sg":"zh-Hans","zh-hans-cn":"zh-Hans","zh-hans-sg":"zh-Hans","zh-hant-hk":"zh-Hant","zh-hant-tw":"zh-Hant","zh-hant-mo":"zh-Hant","zh-hk":"zh-Hant","zh-tw":"zh-Hant","zh-mo":"zh-Hant","fr":"fr-FR","fr-ca":"fr-FR","de":"de-DE","es":"es-ES","nl":"nl-NL","pt":"pt-PT","ja-jp":"ja","ko-kr":"ko","it-it":"it","sv-se":"sv","cs-cz":"cs","da-dk":"da","fi-fi":"fi","hi-in":"hi","id-id":"id","ms-my":"ms","nb":"no","nb-no":"no","no-no":"no","pl-pl":"pl","ro-ro":"ro","th-th":"th","tr-tr":"tr","vi-vn":"vi"};
  function srPublishedLocale(raw) {
    const key = String(raw || "").trim().replace(/_/g, "-").toLowerCase();
    return Object.prototype.hasOwnProperty.call(srPublishedLocales, key) ? srPublishedLocales[key] : "en-US";
  }
  function update() {
    const source = new URL(carrier.href);
    const locale = source.searchParams.get('lang') || document.documentElement.lang || 'en-US';
    const inChinese = /^zh(?:-|$)/i.test(locale);
    const targetLocale = inChinese ? 'zh-Hans' : 'en-US';
    const requestedTheme = source.searchParams.get('theme');
    const theme = ['dark', 'light', 'system'].includes(requestedTheme) ? requestedTheme : null;
    const srLocale = srPublishedLocale(locale);
    const routes = {
      home: 'index.html', wealthx: 'wealthx.html',
      sightreader: srLocale === 'en-US' ? 'sightreader.html' : `sightreader-${srLocale}.html`,
      travelx: inChinese ? 'travelx-zh-Hans.html' : 'travelx.html'
    };
    nav.setAttribute('aria-label', inChinese ? '产品导航' : 'Product navigation');
    for (const a of nav.querySelectorAll('[data-werd-destination]')) {
      const key = a.dataset.werdDestination;
      const url = new URL(routes[key], location.href);
      url.searchParams.set('lang', key === 'sightreader' ? srLocale : (key === 'home' || key === 'wealthx' ? locale : targetLocale));
      if (theme) url.searchParams.set('theme', theme);
      if (a.href !== url.href) a.href = url.href;
    }
  }
  new MutationObserver(update).observe(carrier, { attributes: true, attributeFilter: ['href'] });
  update();
})();
