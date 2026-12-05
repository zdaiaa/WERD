(() => {
  const nav = document.querySelector('.werd-global-nav');
  if (!nav) return;
  const home = nav.querySelector('[data-werd-destination="home"]');
  const carrier = document.getElementById('wealthx-overview-link') || home;
  function update() {
    const source = new URL(carrier.href);
    const locale = source.searchParams.get('lang') || document.documentElement.lang || 'en-US';
    const inChinese = /^zh(?:-|$)/i.test(locale);
    const targetLocale = inChinese ? 'zh-Hans' : 'en-US';
    const requestedTheme = source.searchParams.get('theme');
    const theme = ['dark', 'light', 'system'].includes(requestedTheme) ? requestedTheme : null;
    const routes = {
      home: 'index.html', wealthx: 'wealthx.html',
      sightreader: inChinese ? 'sightreader-zh-Hans.html' : 'sightreader.html',
      travelx: inChinese ? 'travelx-zh-Hans.html' : 'travelx.html'
    };
    nav.setAttribute('aria-label', inChinese ? '产品导航' : 'Product navigation');
    for (const a of nav.querySelectorAll('[data-werd-destination]')) {
      const key = a.dataset.werdDestination;
      const url = new URL(routes[key], location.href);
      url.searchParams.set('lang', key === 'home' || key === 'wealthx' ? locale : targetLocale);
      if (theme) url.searchParams.set('theme', theme);
      if (a.href !== url.href) a.href = url.href;
    }
  }
  new MutationObserver(update).observe(carrier, { attributes: true, attributeFilter: ['href'] });
  update();
})();
