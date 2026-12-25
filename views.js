// 瀏覽數：由 GoatCounter 統計，有人看過就顯示
(() => {
  const SITE = 'https://whatever-notes.goatcounter.com';
  document.querySelectorAll('[data-views]').forEach(async el => {
    try {
      const r = await fetch(`${SITE}/counter/${encodeURIComponent(el.dataset.views)}.json`);
      if (!r.ok) return;
      const n = Number(String((await r.json()).count).replace(/\D/g, ''));
      if (n > 0) { el.textContent = `看過 ${n.toLocaleString('zh-TW')} 次`; el.hidden = false; }
    } catch { /* 讀不到就不顯示 */ }
  });
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = SITE + '/count';
  document.body.append(s);
})();
