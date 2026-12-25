// 瀏覽數：由 GoatCounter 統計，中文版和英文版加在一起，有人看過就顯示
(() => {
  const SITE = 'https://whatever-notes.goatcounter.com', zh = document.documentElement.lang.startsWith('zh');
  const read = async p => {
    try {
      const r = await fetch(`${SITE}/counter/${encodeURIComponent(p)}.json`);
      return r.ok ? Number(String((await r.json()).count).replace(/\D/g, '')) : 0;
    } catch { return 0; }
  };
  document.querySelectorAll('[data-views]').forEach(async el => {
    const p = el.dataset.views, [a, b] = await Promise.all([read(p), read('/en' + p)]), n = a + b;
    if (n > 0) { el.textContent = zh ? `看過 ${n.toLocaleString('zh-TW')} 次` : `${n.toLocaleString('en')} ${n === 1 ? 'view' : 'views'}`; el.hidden = false; }
  });
  // 自動切換語言時，保留訪客原本從哪裡來
  try { const f = sessionStorage.getItem('from'); if (f !== null) { sessionStorage.removeItem('from'); window.goatcounter = { referrer: f }; } } catch {}
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = SITE + '/count';
  document.body.append(s);
})();
