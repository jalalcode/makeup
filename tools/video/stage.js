// Pose the stage at time t (seconds). window.STORY is set by the renderer.
const $ = s => document.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => 1 - Math.pow(1 - clamp(x), 3);
let built = {};

function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

function imgBox(v) {
  const box = el('div', 'img'), fr = el('div', 'frame');
  if (v.crop) {  // {src, x, y, w, h, scale}
    const c = el('div', 'crop'); const s = v.crop.scale || 1;
    c.style.width = v.crop.w * s + 'px'; c.style.height = v.crop.h * s + 'px';
    const im = el('img'); im.src = v.crop.src; im.style.width = v.crop.iw * s + 'px';
    im.style.right = 'auto'; im.style.left = -v.crop.x * s + 'px'; im.style.top = -v.crop.y * s + 'px';
    c.appendChild(im); fr.appendChild(c);
  } else { const im = el('img'); im.src = v.src; if (v.maxh) im.style.maxHeight = v.maxh + 'px'; fr.appendChild(im); }
  if (v.tag) fr.appendChild(el('div', 'tag', v.tag));
  if (v.demo) fr.appendChild(el('div', 'demo-label', 'رسم توضيحي'));
  if (v.flex) box.style.flex = v.flex;
  box.appendChild(fr); return box;
}

function build(sc, i) {
  const root = el('div', 'scene'); root.id = 'sc' + i;
  const col = el('div', 'col');
  if (sc.heading) {
    const h = el('h1'); sc.heading.split(' ').forEach((w, k) => { if (k) h.appendChild(document.createTextNode(' ')); h.appendChild(el('span', 'w', w)); }); col.appendChild(h);
  }
  if (sc.sub) col.appendChild(el('div', 'sub', sc.sub));
  (sc.items || []).forEach((it, k) => {
    const d = el('div', 'item'); d.dataset.k = k;
    d.appendChild(el('span', 'n', it.n || '•')); d.appendChild(el('span', '', it.text)); col.appendChild(d);
  });
  if (sc.banner) { const b = el('div', 'banner', sc.banner.text); b.dataset.banner = 1; col.appendChild(b); }
  root.appendChild(col);
  if (sc.image) root.appendChild(imgBox(sc.image));
  if (sc.pair) {
    const p = el('div', 'img'); const wrap = el('div', 'pair');
    sc.pair.forEach((v, k) => { const c = el('div'); c.dataset.p = k; const b = imgBox(v); c.appendChild(b.firstChild); c.appendChild(el('div', 'cap', v.cap)); wrap.appendChild(c); });
    p.appendChild(wrap); root.appendChild(p);
  }
  if (sc.image_first) root.insertBefore(root.lastChild, root.firstChild);
  return root;
}

function show(e, p, dy = 30) { e.style.opacity = ease(p); e.style.transform = `translateY(${(1 - ease(p)) * dy}px)`; }

function poseScene(sc, i, t) {
  if (!built[i]) { built[i] = build(sc, i); $('#stage').appendChild(built[i]); }
  const root = built[i]; root.style.display = 'flex';
  const local = t - sc.start, out = sc.end - t;
  root.style.opacity = clamp(Math.min(local / 0.4, out / 0.35 + 0.0));
  root.querySelectorAll('h1 .w').forEach((w, k) => show(w, (local - k * 0.12) / 0.4, 20));
  const sub = root.querySelector('.sub'); if (sub) show(sub, (local - 0.5) / 0.5);
  root.querySelectorAll('.item').forEach(d => {
    const it = sc.items[+d.dataset.k]; show(d, (t - it.at) / 0.45);
  });
  const b = root.querySelector('[data-banner]'); if (b) show(b, (t - sc.banner.at) / 0.5);
  const im = root.querySelector('.img');
  if (im && sc.image) { const p = (t - (sc.image.at ?? sc.start + 0.3)) / 0.6; im.style.opacity = ease(p); im.style.transform = `scale(${0.94 + 0.06 * ease(p) + 0.02 * clamp(local / (sc.end - sc.start))})`; }
  if (sc.pair) root.querySelectorAll('[data-p]').forEach(c => show(c, (t - sc.pair[+c.dataset.p].at) / 0.6, 40));
}

function poseCaption(t) {
  const cap = $('#caption');
  const ln = (STORY.lines || []).find(l => t >= l.start && t < l.end + 0.15);
  if (!ln) { cap.innerHTML = ''; return; }
  const max = STORY.caption_words || 7;
  const ws = ln.words; let g = 0;
  for (let k = 0; k < ws.length; k += max) if (t >= ws[k].s - 0.05) g = k;
  const key = ln.start + ':' + g;
  if (cap.dataset.key !== key) {
    cap.dataset.key = key; const box = el('div', 'box');
    ws.slice(g, g + max).forEach((w, k) => { if (k) box.appendChild(document.createTextNode(' ')); const s = el('span', 'w', w.w); s.dataset.k = g + k; box.appendChild(s); });
    cap.innerHTML = ''; cap.appendChild(box);
  }
  cap.querySelectorAll('.w').forEach(s => { const w = ws[+s.dataset.k]; s.classList.toggle('on', t >= w.s && t < w.e); s.classList.toggle('said', t >= w.e); });
}

function poseFull(t) {
  const f = $('#full'); const parts = [STORY.intro, STORY.outro];
  const cur = parts.find(p => p && t >= p.start && t < p.end);
  ['#chrome', '#stage', '#caption'].forEach(s => $(s).style.opacity = cur ? 0 : 1);
  if (!cur) { f.style.display = 'none'; return; }
  f.style.display = 'flex';
  if (f.dataset.k !== cur.kind) {
    f.dataset.k = cur.kind;
    f.innerHTML = `<svg class="logo" viewBox="0 0 100 100"><use href="#logo"/></svg>` + cur.lines.map((l, k) => `<div class="t${k + 1}">${l}</div>`).join('');
  }
  const p = (t - cur.start) / 0.8, q = (cur.end - t) / 0.5;
  f.style.opacity = clamp(Math.min(p, q)); f.querySelector('.logo').style.transform = `scale(${0.8 + 0.2 * ease(p)}) rotate(${(1 - ease(p)) * -20}deg)`;
}

window.pose = function (t) {
  $('#badge').textContent = STORY.badge; $('#brand').textContent = STORY.brand;
  STORY.scenes.forEach((sc, i) => { if (t >= sc.start && t < sc.end) poseScene(sc, i, t); else if (built[i]) built[i].style.display = 'none'; });
  poseCaption(t); poseFull(t);
};
