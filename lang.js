// 語言切換：依瀏覽器語言自動選中文或英文；手動選過就記住
(() => {
  const here = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
  const other = document.querySelector('link[rel=alternate][hreflang^="' + (here === 'zh' ? 'en' : 'zh') + '"]');
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  const first = (navigator.languages && navigator.languages[0]) || navigator.language || 'zh';
  const want = saved || (/^zh/i.test(first) ? 'zh' : 'en');
  // 搜尋引擎不跳轉，兩種語言才都能被收錄
  if (want !== here && other && !/bot|crawl|spider|slurp/i.test(navigator.userAgent) && location.protocol !== 'file:') {
    try { sessionStorage.setItem('from', document.referrer); } catch {}
    location.replace(new URL(other.href).pathname + location.search + location.hash);
    return;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-lang]');
    if (a) try { localStorage.setItem('lang', a.dataset.lang); } catch {}
  });
})();
