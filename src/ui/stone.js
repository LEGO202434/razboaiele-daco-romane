// Live raking light over a baked relief (normal + height maps from tools/relief). Draws only when the light moves.
const VS = `#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D uN,uH,uT; uniform vec2 uRes,uL; uniform vec4 uBand,uMap,uTxt; uniform float uLz,uK,uLo,uHi,uInt,uWall,uFade,uS; uniform vec3 uCol; out vec4 o;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*ns(p); p=p*2.03+7.1; a*=.5; } return s; }
vec2 uv(vec2 p){ return (p-uMap.xy)/uMap.zw; }
bool inB(vec2 p){ return p.y>uBand.y && p.y<uBand.y+uBand.w; }
float rel(vec2 p,float l){ return mix(uLo,uHi,textureLod(uH,uv(p),l).r)*uK; }
float bead(float y,float c,float r){ float d=(y-c)/r; return abs(d)<1. ? r*.75*sqrt(1.-d*d) : 0.; }
float mould(float y){ float r=6.*uS; return max(max(bead(y,uBand.y,r),bead(y,uBand.y+uBand.w,r)),bead(y,uBand.y+uBand.w+13.*uS,r*.55)); }
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y); float h=0.,ao=1.,gold=0.; vec2 n=vec2(0.);
  bool b=inB(p);
  if(b){ vec2 u=uv(p); n=vec2(texture(uN,vec2(u.x,u.y*.5)).r,texture(uN,vec2(u.x,.5+u.y*.5)).r)*2.-1.; n/=max(.25,sqrt(max(0.,1.-dot(n,n)))); h=rel(p,0.);
    float a1=rel(p,3.),a2=rel(p,5.); ao=clamp(1.+(h-a1)*9./uK+(h-a2)*5./uK,.22,1.15); }
  if(uWall>0.){ float m=mould(p.y); if(m>0.){ n=vec2(0.,-(mould(p.y+1.)-mould(p.y-1.))*.5); h=m; ao=1.; }
    vec2 t=(p-uTxt.xy)/uTxt.zw; if(t.x>0.&&t.y>0.&&t.x<1.&&t.y<1.){ vec4 c=texture(uT,t); if(c.b>0.){ n=(c.rg*2.-1.)*1.5; gold=smoothstep(0.,.12,c.b); ao=1.-.35*c.b; h=-c.b*8.*uS; } } }
  vec2 q=p/uS; float g=fbm(q*.012),v=fbm(q*.05+4.);
  n+=(vec2(ns(q*.7),ns(q*.7+31.))-.5)*.10*(1.-gold)+(vec2(fbm(q*.045),fbm(q*.045+9.))-.5)*.16*(b?.3:1.);
  vec3 N=normalize(vec3(n,1.)); vec3 L=vec3(uL-p,uLz-h); float d=length(L); L/=d;
  float sh=1.; if(b){ vec2 dir=normalize(uL-p+.001); float sl=(uLz-h)/max(1.,length(uL-p)),mx=min(.3*uK,length(uL-p)),t=1.5+hash(p); for(int i=0;i<44;i++){ if(t>mx) break; vec2 r=p+dir*t; if(!inB(r)) break; float e=rel(r,0.)-(h+sl*t); if(e>0.) sh=min(sh,1.-e/(t*.13+1.)); t*=1.09; t+=.6; } sh=max(sh,0.); }
  float R=uLz*2.3, fall=1./(1.+d*d/(R*R)), df=max(dot(N,L),0.)*(.14+.86*sh);
  vec3 alb=mix(vec3(.80,.73,.63),vec3(.93,.87,.78),g)*(.86+.24*v); alb=mix(alb,vec3(.92,.60,.20),gold);
  float sp=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),mix(26.,18.,gold))*sh*mix(.10,.9,gold);
  vec3 c=alb*(uCol*df*fall*2.55*uInt+vec3(.045,.05,.062)*(.6+.4*N.z))*ao+uCol*sp*fall*uInt*mix(vec3(1.),vec3(1.,.8,.45),gold);
  c=pow(1.-exp(-c*1.35),vec3(.83)); 
  if(uFade>0.) c*=mix(1.,.0,smoothstep(uFade,uFade+46.*uS,p.y)*.95);
  o=vec4(c+(hash(p+3.)-.5)*.012,1.);
}`;

const load = (id) => new Promise((ok, no) => {
  if (window.RELIEF?.[id]) return ok(window.RELIEF[id]);
  const s = document.createElement('script'); s.src = `js/relief/${id}.js`; s.onload = () => ok(window.RELIEF[id]); s.onerror = no; document.head.append(s);
});
const image = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

// Turn live text into a V-cut inscription: rg = slope, b = depth.
function carveText(els, box, scale) {
  const w = Math.ceil(box.width * scale), h = Math.ceil(box.height * scale), c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; let cut = 0;
  for (const el of els) {
    const s = getComputedStyle(el), r = el.getBoundingClientRect(), f = parseFloat(s.fontSize) * scale, ls = (parseFloat(s.letterSpacing) || 0) * scale; cut = Math.max(cut, f * 0.055);
    x.font = `${s.fontWeight} ${f}px ${s.fontFamily}`; const m = x.measureText('M'), asc = m.fontBoundingBoxAscent, y = (r.top - box.top) * scale + (r.height * scale - asc - m.fontBoundingBoxDescent) / 2 + asc;
    let px = (r.left - box.left) * scale; for (const ch of el.textContent.toLocaleUpperCase('ro')) { x.fillText(ch, px, y); px += x.measureText(ch).width + ls; }
  }
  const a = x.getImageData(0, 0, w, h).data, INF = 1e9, D = new Float32Array(w * h); // squared distance to the edge of the letter
  for (let i = 0; i < D.length; i++) D[i] = a[i * 4 + 3] > 127 ? INF : 0;
  const pass = (n, get, set) => { const v = new Int32Array(n), z = new Float32Array(n + 1), g = new Float32Array(n); for (let i = 0; i < n; i++) g[i] = get(i); let k = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < n; q++) { let s; do { s = (g[q] + q * q - g[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k]); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; set(q, (q - v[k]) ** 2 + g[v[k]]); } };
  for (let i = 0; i < w; i++) pass(h, (j) => D[j * w + i], (j, d) => { D[j * w + i] = d; });
  for (let j = 0; j < h; j++) pass(w, (i) => D[j * w + i], (i, d) => { D[j * w + i] = d; });
  const E = new Float32Array(w * h); for (let i = 0; i < E.length; i++) E[i] = Math.min(cut, Math.sqrt(D[i]) - (D[i] ? 1 - a[i * 4 + 3] / 255 : 0));
  const S = E.slice(); for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; S[k] = (E[k] * 4 + (E[k - 1] + E[k + 1] + E[k - w] + E[k + w]) * 2 + E[k - w - 1] + E[k - w + 1] + E[k + w - 1] + E[k + w + 1]) / 16; }
  const o = new Uint8Array(w * h * 4); for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; o[k * 4] = 127.5 + 127 * Math.max(-1, Math.min(1, (S[k + 1] - S[k - 1]) / 2)); o[k * 4 + 1] = 127.5 + 127 * Math.max(-1, Math.min(1, (S[k + w] - S[k - w]) / 2)); o[k * 4 + 2] = 255 * Math.min(1, S[k] / cut); o[k * 4 + 3] = 255; }
  return { w, h, data: o };
}

// opts: canvas, id, focus [x,y] (part of the relief kept in view), ember, band() → rect of the frieze, text → elements to carve, fadeFrom() → px
export async function stone({ canvas, id, focus = [0.5, 1], ember = false, band, text, fadeFrom }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) throw new Error('no webgl2');
  const R = await load(id), [ni, zi] = await Promise.all([image(R.n), image(R.z)]);
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error('link'); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.bindAttribLocation(P, 0, 'p'); const loc = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(P, n), u = Object.fromEntries(['uN', 'uH', 'uT', 'uRes', 'uL', 'uBand', 'uMap', 'uTxt', 'uLz', 'uK', 'uLo', 'uHi', 'uInt', 'uWall', 'uFade', 'uS', 'uCol'].map((n) => [n, U(n)]));
  const tex = (i, mip) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); };
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  tex(0, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, ni); gl.generateMipmap(gl.TEXTURE_2D); tex(1, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, zi); gl.generateMipmap(gl.TEXTURE_2D);
  tex(2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  gl.uniform1i(u.uN, 0); gl.uniform1i(u.uH, 1); gl.uniform1i(u.uT, 2); gl.uniform1f(u.uLo, R.lo); gl.uniform1f(u.uHi, R.hi); gl.uniform3fv(u.uCol, ember ? [1, 0.52, 0.24] : [1, 0.83, 0.6]);

  const S = { x: 0.5, y: 0.2, i: 1, tx: 0.5, ty: 0.2, ti: 1, ease: 0.085, raf: 0, alive: true }; let s = 1, H = 0;
  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    s = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (w * h))); canvas.width = Math.round(w * s); canvas.height = Math.round(h * s); gl.viewport(0, 0, canvas.width, canvas.height);
    const b = band ? band() : { x: 0, y: 0, w, h }, z = Math.max(b.w / R.w, b.h / R.h), iw = R.w * z, ih = R.h * z;
    H = b.h; gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform4f(u.uBand, b.x * s, b.y * s, b.w * s, b.h * s);
    gl.uniform4f(u.uMap, (b.x + Math.min(0, Math.max(b.w - iw, b.w / 2 - iw * focus[0]))) * s, (b.y + (b.h - ih) * focus[1]) * s, iw * s, ih * s);
    gl.uniform1f(u.uK, R.k * z * s); gl.uniform1f(u.uS, s); gl.uniform1f(u.uWall, text ? 1 : 0); gl.uniform1f(u.uFade, fadeFrom ? fadeFrom() * s : 0);
    if (text) { const cr = canvas.getBoundingClientRect(), rs = text.map((e) => e.getBoundingClientRect()), pad = 6, box = { left: Math.min(...rs.map((r) => r.left)) - pad, top: Math.min(...rs.map((r) => r.top)) - pad }; box.width = Math.max(...rs.map((r) => r.right)) + pad - box.left; box.height = Math.max(...rs.map((r) => r.bottom)) + pad - box.top; const T = carveText(text, box, s); gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, T.w, T.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, T.data); gl.uniform4f(u.uTxt, (box.left - cr.left) * s, (box.top - cr.top) * s, T.w, T.h); }
    draw();
  }
  function draw() { gl.uniform2f(u.uL, S.x * canvas.width, S.y * canvas.height); gl.uniform1f(u.uLz, Math.max(120, H * 0.42) * s); gl.uniform1f(u.uInt, S.i); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function tick(now) { S.raf = 0; if (!S.alive) return; const f = 1 - (1 - S.ease) ** Math.min(6, S.last ? (now - S.last) / 16.7 : 1); S.last = now; S.x += (S.tx - S.x) * f; S.y += (S.ty - S.y) * f; S.i += (S.ti - S.i) * f; draw(); if (Math.abs(S.tx - S.x) + Math.abs(S.ty - S.y) + Math.abs(S.ti - S.i) > 0.002) S.raf = requestAnimationFrame(tick); }
  canvas.addEventListener('webglcontextlost', () => { S.alive = false; canvas.remove(); });
  new ResizeObserver(layout).observe(canvas); layout();
  return { layout, set(x, y, i = 1) { Object.assign(S, { x, y, i, tx: x, ty: y, ti: i }); draw(); }, to(x, y, i = 1, ease = 0.085) { Object.assign(S, { tx: x, ty: y, ti: i, ease }); if (!S.raf) { S.last = 0; S.raf = requestAnimationFrame(tick); } } };
}
