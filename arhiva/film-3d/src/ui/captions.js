// HTML caption layer over the 3D stage. All state is derived from p, so rewinding just works.
import * as THREE from 'three';
import { causes, stops, frieze } from '../data/content.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function titleHTML(parts) {
  let i = 0;
  return parts.map(([text, it]) => text.trim().split(/\s+/).map((w) => {
    const word = `<span class="w"><span style="--i:${i++}">${esc(w)}</span></span>`;
    return it ? `<em>${word}</em>` : word;
  }).join(' ')).join(' ');
}

export class Captions {
  constructor(root, data, film) {
    this.root = root; this.data = data; this.film = film;
    this.v = new THREE.Vector3();
    root.innerHTML = data.map((s, si) => {
      const beats = s.beats.map((b, bi) => {
        if (b.cause !== undefined) {
          const c = causes[b.cause];
          return `<div class="beat beat--cause" data-b="${bi}"><p class="tag tag--${c.tag === 'Sigur' ? 'sure' : 'debated'}">${c.tag}</p><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`;
        }
        if (b.stop !== undefined) {
          const c = stops[b.stop];
          return `<div class="beat beat--stop" data-b="${bi}"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}</div>`;
        }
        if (b.frieze) {
          return `<div class="beat beat--frieze" data-b="${bi}">${frieze.map((f, k) => `<div class="fz" data-k="${k}"><span class="fz__n">${k + 1} / 6</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join('')}</div>`;
        }
        return `<div class="beat" data-b="${bi}">${(b.text || []).map((t) => `<p>${esc(t)}</p>`).join('')}</div>`;
      }).join('');
      return `<section class="cap cap--${s.id}" data-id="${s.id}" data-theme="${s.theme}" aria-labelledby="cap-${s.id}">
        <p class="cap__n" aria-hidden="true">${String(si + 1).padStart(2, '0')}<span> / ${String(data.length).padStart(2, '0')}</span></p>
        <h2 class="cap__title" id="cap-${s.id}">${titleHTML(s.title)}</h2>
        <div class="cap__beats">${beats}</div>
      </section>`;
    }).join('') + `<div class="labels" aria-hidden="true"><svg class="labels__svg"></svg></div><div class="pins" aria-hidden="true"></div>`;

    this.caps = [...root.querySelectorAll('.cap')];
    this.beats = this.caps.map((c) => [...c.querySelectorAll('.cap__beats > .beat')]);
    this.fz = [...root.querySelectorAll('.fz')];
    // draco part labels
    const dr = data.find((d) => d.id === 'draco');
    this.labelsEl = root.querySelector('.labels');
    this.svg = root.querySelector('.labels__svg');
    this.labels = dr.labels.map((l) => {
      const el = document.createElement('div');
      el.className = 'lbl';
      el.innerHTML = `<h3>${esc(l.title)}</h3><p>${esc(l.text)}</p>`;
      this.labelsEl.appendChild(el);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('r', '3.5');
      const num = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      num.setAttribute('text-anchor', 'middle');
      this.svg.append(line, dot, num);
      return { ...l, el, line, dot, num };
    });
    this.pinsEl = root.querySelector('.pins');
    this.pinPool = [];
    this.state = {};
  }

  project(pos, cam, w, h) {
    this.v.copy(pos).project(cam);
    return { x: (this.v.x * 0.5 + 0.5) * w, y: (-this.v.y * 0.5 + 0.5) * h, behind: this.v.z > 1 };
  }

  update(p) {
    const ents = this.film.entries;
    ents.forEach((e, i) => {
      const c = (p - e.start) / (e.end - e.start);
      const first = i === 0, last = i === ents.length - 1;
      const on = (first ? c >= -0.01 : c > 0.035) && (last ? c < 1.0 : c < 0.965);
      if (this.caps[i]._on !== on) { this.caps[i]._on = on; this.caps[i].classList.toggle('is-on', on); }
      const beats = this.data[i].beats;
      const mod = this.film.modules.find((m) => m.entries.length === 1 && m.entries[0] === e.id);
      const cb = mod ? Math.min(1, Math.max(0, (p - mod.a) / (mod.b - mod.a))) : c;
      let bi = 0;
      beats.forEach((b, k) => { if (cb >= b.at) bi = k; });
      if (this.caps[i]._b !== bi) {
        this.caps[i]._b = bi;
        this.beats[i].forEach((el, k) => el.classList.toggle('is-on', k === bi));
      }
      if (this.data[i].id === 'draco') this.drawLabels(on && c > 0.56 && c < 0.93);
    });
    // frieze captions are driven by the column scene
    const col = this.film.modules.find((m) => m.scene.id === 'column');
    const fi = col && col.scene.friezeIndex !== undefined ? col.scene.friezeIndex : -1;
    if (this._fi !== fi) {
      this._fi = fi; this.fz.forEach((el, k) => el.classList.toggle('is-on', k === fi));
      const cc = this.caps.find((c) => c.dataset.id === 'column'); if (cc) cc.classList.toggle('is-frieze', fi >= 0);
    }
    this.drawPins();
  }

  drawLabels(show) {
    this.labelsEl.classList.toggle('is-on', show);
    if (!show) return;
    const mod = this.film.modules.find((m) => m.scene.id === 'draco');
    const cam = this.film.stage.camera, { w, h } = this.film.stage.size;
    const anchors = mod.scene.anchors();
    const narrow = w < 768;
    this.svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    // each label goes to the side of the screen its anchor is on, ordered top to bottom
    const items = this.labels.map((l) => ({ l, a: this.project(anchors[l.part], cam, w, h) }));
    items.forEach((it) => { it.side = it.a.x < w / 2 ? 'l' : 'r'; });
    for (const sd of ['l', 'r']) {
      const list = items.filter((it) => it.side === sd).sort((p, q) => p.a.y - q.a.y);
      if (list.length > 2) { const far = list.sort((p, q) => Math.abs(q.a.x - w / 2) - Math.abs(p.a.x - w / 2)); far.slice(2).forEach((it) => { it.side = sd === 'l' ? 'r' : 'l'; }); }
    }
    const slots = [0.2, 0.56];
    for (const sd of ['l', 'r']) items.filter((it) => it.side === sd).sort((p, q) => p.a.y - q.a.y).forEach((it, i) => { it.slot = slots[Math.min(i, 1)]; });
    items.forEach(({ l, a, side, slot }) => {
      const idx = this.labels.indexOf(l);
      const lw = narrow ? w - 32 : Math.min(300, w * 0.2);
      const lx = narrow ? 16 : side === 'r' ? w - lw - w * 0.05 : w * 0.05;
      const ly = narrow ? h * 0.37 + idx * h * 0.064 : h * slot;
      l.el.style.transform = `translate(${lx}px, ${ly}px)`;
      l.el.style.textAlign = side === 'r' ? 'left' : 'left';
      l.el.style.width = lw + 'px';
      const ex = side === 'r' ? lx - 10 : lx + lw + 10;
      const ey = ly + 12;
      const mx = side === 'r' ? ex - 30 : ex + 30;
      l.line.setAttribute('points', narrow ? '' : `${a.x},${a.y} ${mx},${ey} ${ex},${ey}`);
      if (!narrow) delete l.el.dataset.n;
      if (narrow) { l.el.dataset.n = this.labels.indexOf(l) + 1; l.num.textContent = this.labels.indexOf(l) + 1; l.num.setAttribute('x', a.x); l.num.setAttribute('y', a.y + 4); }
      l.num.style.display = narrow ? '' : 'none';
      l.dot.setAttribute('cx', a.x); l.dot.setAttribute('cy', a.y); l.dot.setAttribute('r', narrow ? 9 : 3.5);
    });
  }

  // generic projected place labels for map-like scenes
  drawPins() {
    const cur = this.film.transition ? null : this.film.current;
    const list = cur && cur.scene.pins ? cur.scene.pins() : [];
    const cam = this.film.stage.camera, { w, h } = this.film.stage.size;
    while (this.pinPool.length < list.length) {
      const el = document.createElement('div'); el.className = 'pin'; this.pinsEl.appendChild(el); this.pinPool.push(el);
    }
    this.pinPool.forEach((el, i) => {
      const it = list[i];
      if (!it || it.o <= 0.01) { if (el._v !== 0) { el.style.opacity = 0; el._v = 0; } return; }
      const a = this.project(it.pos, cam, w, h);
      if (el._t !== it.text) { el.textContent = it.text; el._t = it.text; }
      el.className = 'pin' + (it.cls ? ' pin--' + it.cls : '');
      if (el._t2 !== it.text) { el._t2 = it.text; el._w = el.offsetWidth; }
      const shift = a.x + el._w > w - 16 ? el._w : 0;
      el.style.transform = `translate(${Math.max(12, a.x - shift)}px, ${a.y}px)`;
      el.style.opacity = a.behind ? 0 : it.o; el._v = 1;
    });
  }
}
