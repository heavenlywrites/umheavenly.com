/* ---------- github contributions, glittering ---------- */
(async () => {
  const box = document.getElementById('github'), svg = document.getElementById('led'), tip = document.getElementById('ghtip'); if (!box) return;
  const draw0 = () => { const S = 12, Q = 9.4, NS = 'http://www.w3.org/2000/svg'; svg.setAttribute('viewBox', `0 0 ${53 * S} ${7 * S}`); svg.innerHTML = '';
    for (let x = 0; x < 53; x++) for (let y = 0; y < 7; y++) { const e = document.createElementNS(NS, 'rect'); e.setAttribute('x', x * S + (S - Q) / 2); e.setAttribute('y', y * S + (S - Q) / 2); e.setAttribute('width', Q); e.setAttribute('height', Q); e.setAttribute('rx', 2); e.setAttribute('class', 'l0'); svg.append(e); } };
  draw0();
  try {
    let d = null;
    for (const u of ['https://github-contributions-api.jogruber.de/v4/heavenlywrites?y=last', 'https://github-contributions-api.deno.dev/heavenlywrites.json']) {
      try { const r = await fetch(u); if (!r.ok) continue; const j = await r.json();
        if (Array.isArray(j.contributions) && j.contributions.length && j.contributions[0].date) { d = j.contributions; break; }
        if (Array.isArray(j.contributions) && Array.isArray(j.contributions[0])) { const lv = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
          d = j.contributions.flat().map(c => ({ date: c.date, count: c.contributionCount, level: lv[c.contributionLevel] || 0 })).slice(-365); break; }
      } catch (e) {}
    }
    if (!d) { try { const r = await fetch('https://ghchart.rshah.org/heavenlywrites'); if (r.ok) { const x = new DOMParser().parseFromString(await r.text(), 'image/svg+xml');
        const rs = [...x.querySelectorAll('rect[data-date]')]; if (rs.length) { const fill = e => (e.getAttribute('fill') || (e.getAttribute('style') || '').replace(/.*fill:\s*([^;]+).*/, '$1') || '').trim().toLowerCase();
          const lum = c => { const m = c.match(/#?([0-9a-f]{6})/); if (!m) return 1; const n = parseInt(m[1], 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) / 255; };
          const fs = [...new Set(rs.map(fill))].sort((p, q) => lum(q) - lum(p));
          d = rs.map(e => ({ date: e.getAttribute('data-date'), count: +(e.getAttribute('data-score') || e.getAttribute('data-count') || 0), level: Math.min(4, Math.round(fs.indexOf(fill(e)) * 4 / Math.max(1, fs.length - 1))) })).sort((p, q) => p.date < q.date ? -1 : 1); } } } catch (e) {} }
    if (!d) { const im = new Image(); im.alt = "heavenly's GitHub contributions"; im.className = 'ghimg'; im.onload = () => { svg.style.display = 'none'; box.append(im); }; im.src = 'https://ghchart.rshah.org/c95884/heavenlywrites'; throw 0; }
    const first = new Date(d[0].date + 'T00:00:00').getDay(), S = 12, Q = 9.4, NS = 'http://www.w3.org/2000/svg';
    const weeks = Math.ceil((d.length + first) / 7), months = {};
    d.forEach(c => { const m = c.date.slice(0, 7); months[m] = (months[m] || 0) + (c.count | 0); });
    svg.setAttribute('viewBox', `0 0 ${weeks * S} ${7 * S}`);
    svg.innerHTML = '<defs><filter id="glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="1.3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    d.forEach((c, k) => { const i = k + first, x = Math.floor(i / 7), y = i % 7, e = document.createElementNS(NS, 'rect');
      e.setAttribute('x', x * S + (S - Q) / 2); e.setAttribute('y', y * S + (S - Q) / 2); e.setAttribute('width', Q); e.setAttribute('height', Q); e.setAttribute('rx', 2);
      const lv = Math.max(0, Math.min(4, c.level | 0)); e.setAttribute('class', 'l' + lv + (lv ? ' on' + (Math.random() < .4 ? ' tw' : '') : ''));
      if (lv) e.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
      e.dataset.m = c.date.slice(0, 7); svg.append(e); });
    let picked = null, hideT;
    svg.addEventListener('click', ev => {
      const e = ev.target.closest('rect'); if (!e) return; const m = e.dataset.m;
      svg.classList.add('pick'); svg.querySelectorAll('rect').forEach(x => x.classList.toggle('sel', x.dataset.m === m));
      const [yy, mm] = m.split('-').map(Number), n = months[m] || 0;
      tip.textContent = new Date(yy, mm - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + ' · ' + n + (n === 1 ? ' contribution' : ' contributions');
      tip.classList.add('on'); clearTimeout(hideT); hideT = setTimeout(() => { tip.classList.remove('on'); svg.classList.remove('pick'); }, 3500);
    });
    box.hidden = false;
  } catch (e) { /* keep the empty board if GitHub can't be reached */ }
})();


