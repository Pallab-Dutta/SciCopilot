/* Eratost's Living Knowledge Grid, vendored by tools/vendor_eratost.py from the Eratost homepage (web/index.html). Do not edit here: change Eratost and re-run the script.
   Needs three.js r128 loaded first and the hidden story elements: endbottom f1text fdbar frame0 frame1 framed h2banner heroMark hint jlogo journeytext jverb jwith lab-hi lab-hyp lab-peak leftblock leftmark ln-hi ln-hyp ln-peak nav navwrap scrollspace story storyhold sunShadow tag */
// ===================== CONFIG (defaults = the liked set) =====================
const CFG = {
  // grid density + world size (WZ = near depth; gridDepth = how far back it extends toward the top)
  NX: 240, WX: 34, WZ: 23, gridDepth: 30,
  // orbit camera
  fov: 34, radius: 17.2, elevDeg: 23, azimDeg: 0, targetY: 0.4,
  // interaction
  brushRadius: 2.6, cap: 1.0, grow: 2.4, relaxTau: 9.0, heightScale: 2.5,
  // idle wave
  undAmp: 0.16, undSpeed: 0.5,
  // contour fade
  alphaFloor: 0.05, alphaExp: 0.65, alphaMult: 1.0, dotCut: 0.12,
  // fog (edge/top fade)
  fogNear: 16, fogFar: 32,
  // colours (live) + terrain ramp (set by the Light/Dark preset)
  cream: 0x171310, grid: 0x5fa2bf, ambient: 0.62, light: [-0.45, 0.8, 0.35],
  ramp: [ [0.953,0.925,0.874], [0.906,0.847,0.761], [0.831,0.698,0.588],
          [0.765,0.533,0.435], [0.659,0.314,0.286] ],
  // path / road
  pathW0: 0.12, pathW1: 0.45, clearR: 5.5, contour: 0.32, colMot: 0xa85049, colRes: 0xd98a3d, colCon: 0x5f9170,
  dashCol: 0xf8f3ea, dashSize: 0.22, dashGap: 0.16, labelSize: 20, introSize: 20, pinScale: 0.6, endSurface: 1, endDim: 0.5, endRaise: 1.5, pinStyle: 0, dotCount: 650,
  markScale: 0.6, markCol: 0xffffff, destCol: 0xffffff, destPtCol: 0x5f9170, srcPtCol: 0xa85049, dotCol: 0xffffff, hiDensCol: 0x206fee,
  // end-composition text sizes (as a fraction of the on-screen strip length) + screen gaps (px)
  journeyScale: 0.06, verbScale: 0.07, withScale: 0.04, gapJourney: 30, gapVerb: 100, gapWith: 74, gapCard: 14,
  // intro-label chips + the fade pace, and the left intro block
  labelBox: 1, labelBg: 0xffffff, labelFg: 0x000000, labelFadeEnd: 0.25, leftW: 240, leftDelay: 2, leftFont: 28,
  leftBlur: 10, leftAlpha: 0.94, leftTagCol: 0xba5757, leftBg: 0xffffff, leftName: 0x1e2a31, cardBg: 0xffffff, cardAlpha: 1,
  cardBlur: 0, wmBase: 0xd1d1d1, wmDark: 0x1e2a31, wmOp: 1, logoStill: 0x1e2a31, logoMove: 0xba5757, logoRing: 0xd1d1d1, logoOp: 1,
  quoteFont: 25, dividerPos: -9, quoteWeight: 670, cardH: 20, labelGap: 16, xray: 1,
  f0Bg: 0x617d9e, f0Alpha: 0.4, f0Blur: 5, h2Left: 5, h2Top: 11, expBottom: 8,
  navBg: 0x617d9e, navAlpha: 0.4, navBlur: 5,
  h2Col: 0xffffff, endTextCol: 0xf1e8da, navTextCol: 0xf1e8da, navHover: 0xa85049, textShadow: 1, cardShow: 1,
  // homepage integration: end-card logo (the name and the gap follow the live homepage's 210 : 50 : 5), the logo's
  // shadow (fade in logo widths, as the homepage), the hold before the sections, the sections' glass, nav brand
  logoW: 150, shadowFade: 2.0, shadowDark: 0.30, shadowClip: 1, holdVh: 40, gridStop: 0.9, f0Radius: 22, fdRadius: 22,
  secBg: 0x617d9e, secAlpha: 0.4, secBlur: 5, secText: 0xffffff, secMuted: 0xf1e8da, secGap: 28,
  navBrandA: 0x1e2a31, navBrandB: 0xd1d1d1,
};
// the owner's tuned Light set (owner_light_values.json)
const OWNER = {"elevDeg": 23, "azimDeg": 0, "radius": 17.2, "fov": 34, "NX": 240, "gridDepth": 30, "clearR": 5.5, "contour": 0.32, "cream": "#f8f3ea", "grid": "#4a443c", "hiDensCol": "#206fee", "heightScale": 2.5, "brushRadius": 2.6, "grow": 2.4, "relaxTau": 9, "cap": 1, "undAmp": 0.16, "undSpeed": 0.5, "alphaFloor": 0.05, "alphaExp": 0.65, "alphaMult": 1, "fogNear": 16, "fogFar": 32, "pathW0": 0.12, "pathW1": 0.45, "colMot": "#a85049", "colRes": "#d98a3d", "colCon": "#5f9170", "dashCol": "#f8f3ea", "dashSize": 0.22, "dashGap": 0.16, "xray": 1, "labelSize": 20, "labelFadeEnd": 0.25, "labelGap": 16, "labelBox": 1, "labelBg": "#4a443c", "labelFg": "#f8f3ea", "leftW": 240, "leftFont": 28, "leftAlpha": 0.94, "leftBlur": 10, "leftTagCol": "#ba5757", "quoteFont": 25, "quoteWeight": 670, "cardH": 20, "dividerPos": -9, "leftBg": "#ffffff", "leftName": "#1e2a31", "cardBg": "#ffffff", "cardAlpha": 1, "cardBlur": 0, "cardShow": 0, "wmBase": "#b8b8b8", "wmDark": "#1e2a31", "wmOp": 1, "logoStill": "#1e2a31", "logoMove": "#ba5757", "logoRing": "#d1d1d1", "logoOp": 1, "f0Alpha": 0.4, "f0Blur": 5, "f0Bg": "#000000", "h2Left": 5, "h2Top": 11, "expBottom": 8, "navBg": "#000000", "navAlpha": 0.4, "navBlur": 5, "h2Col": "#4a443c", "endTextCol": "#4a443c", "textShadow": 0, "navTextCol": "#ffffff", "navHover": "#000000", "leftDelay": 2, "introSize": 20, "pinScale": 0.6, "destCol": "#4a443c", "destPtCol": "#5f9170", "endSurface": 1, "endDim": 0.5, "endRaise": 1.5, "journeyScale": 0.06, "verbScale": 0.07, "withScale": 0.04, "gapJourney": 30, "gapVerb": 100, "gapWith": 74, "gapCard": 14, "pinStyle": 0, "dotCount": 650, "dotCut": 0.12, "dotCol": "#ffffff", "markScale": 0.6, "markCol": "#4a443c", "srcPtCol": "#a85049", "secBg": "#000000", "secAlpha": 0.4, "secBlur": 5, "secText": "#ffffff", "secMuted": "#e9e3d8", "navBrandA": "#ffffff", "navBrandB": "#b8b8b8"};
for (const k in OWNER) CFG[k] = (typeof OWNER[k] === 'string' && OWNER[k][0] === '#') ? parseInt(OWNER[k].slice(1), 16) : OWNER[k];
const THEMES = {
  light: { cream: 0xf8f3ea, grid: 0x4a443c,
    ramp: [[0.953,0.925,0.874],[0.906,0.847,0.761],[0.831,0.698,0.588],[0.765,0.533,0.435],[0.659,0.314,0.286]] },
  dark:  { cream: 0x171310, grid: 0x9a8a78,
    ramp: [[0.090,0.075,0.065],[0.220,0.150,0.120],[0.450,0.270,0.210],[0.720,0.400,0.280],[0.960,0.620,0.360]] },
};
// =============================================================================
// phone / portrait: lighter grid for smooth touch, a deeper grid that runs off the bottom edge,
// a thicker path, a bigger end-frame verb, and a flag the choreography + labels read below.
const MOB = innerWidth < 700 || innerHeight > innerWidth;
document.body.classList.toggle('mob', MOB);
if (MOB) { CFG.NX = 160; CFG.dotCount = 420; CFG.WZ = 40; CFG.verbScale = 0.16; CFG.journeyScale = 0.10; CFG.withScale = 0.10; CFG.pathW1 = 0.6; CFG.quoteFont = 18; CFG.quoteWeight = 600; CFG.dividerPos = -14; }
const FACTORY = JSON.parse(JSON.stringify(CFG));   // shipped defaults (dark) before any user save
let curTheme = 'light', SAVED = false;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement); renderer.domElement.id = 'lkg-canvas'; renderer.domElement.setAttribute('aria-hidden', 'true');

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(CFG.cream, CFG.fogNear, CFG.fogFar);
const camera = new THREE.PerspectiveCamera(CFG.fov, innerWidth / innerHeight, 0.1, 600);

// Portrait/narrow screens: dolly the camera back so the (horizontal) journey strip still fits the
// width, and scale the fog to match, so a phone gets the same framing as a wide desktop.
// Clamps to 1 on wide aspects, so desktop is unchanged.
let VIEWK = 1;
function computeViewK(){ const a = innerWidth / innerHeight; VIEWK = Math.max(1, Math.min(3.4, 1.4 / Math.max(a, 0.30))); }
computeViewK();

const L = (() => { const [x,y,z] = CFG.light, m = Math.hypot(x,y,z); return [x/m,y/m,z/m]; })();
let BG, INK, R0, RAMP_BASE = [[0.090,0.075,0.065],[0.220,0.150,0.120],[0.450,0.270,0.210],[0.720,0.400,0.280],[0.960,0.620,0.360]];
{ const th = THEMES[curTheme];                          // start in the chosen theme (Light unless switched)
  if (th) { RAMP_BASE = th.ramp.map(c => c.slice());
            if (!SAVED && curTheme !== 'light') { CFG.cream = th.cream; CFG.grid = th.grid; CFG.hiDensCol = rgb2hex(th.ramp[4]); } } }
function toRGB(hex) { return [((hex>>16)&255)/255, ((hex>>8)&255)/255, (hex&255)/255]; }
function hex6(hex) { return '#' + (hex >>> 0).toString(16).padStart(6,'0'); }
function rgb2hex(c){ return (Math.round(c[0]*255)<<16)|(Math.round(c[1]*255)<<8)|Math.round(c[2]*255); }
function rgbaHex(hex, a){ const c = toRGB(hex); return 'rgba('+Math.round(c[0]*255)+','+Math.round(c[1]*255)+','+Math.round(c[2]*255)+','+a+')'; }
function applyRamp(){                                   // regenerate the density colormap toward the chosen high-density colour
  const b = RAMP_BASE, hi = toRGB(CFG.hiDensCol), r = [ b[0].slice() ];
  for (let i=1;i<5;i++){ const tt=(i-1)/3; r.push([ b[1][0]+(hi[0]-b[1][0])*tt, b[1][1]+(hi[1]-b[1][1])*tt, b[1][2]+(hi[2]-b[1][2])*tt ]); }
  CFG.ramp = r; R0 = r[0];
}
function applyColors() {
  BG = toRGB(CFG.cream); INK = toRGB(CFG.grid); R0 = CFG.ramp[0];
  renderer.setClearColor(CFG.cream, 1);
  scene.fog.color.setHex(CFG.cream);
  document.body.style.background = hex6(CFG.cream);
  const lum = 0.299*BG[0] + 0.587*BG[1] + 0.114*BG[2], rs = document.documentElement.style;
  if (lum < 0.5) {   // dark background -> light foreground
    rs.setProperty('--fg','#f1e8da'); rs.setProperty('--fg2','rgba(241,232,218,.82)'); rs.setProperty('--fg3','rgba(241,232,218,.52)');
    rs.setProperty('--line','rgba(241,232,218,.22)'); rs.setProperty('--panelbg','rgba(26,20,15,.6)');
  } else {           // light background -> dark foreground
    rs.setProperty('--fg','#2c2824'); rs.setProperty('--fg2','#5f564c'); rs.setProperty('--fg3','#8a7d6e');
    rs.setProperty('--line','rgba(52,48,43,.22)'); rs.setProperty('--panelbg','rgba(248,243,234,.72)');
  }
  rs.setProperty('--cream-solid', hex6(CFG.cream));
}
function applyText(){ const rs=document.documentElement.style; rs.setProperty('--lblsize', CFG.labelSize+'px'); rs.setProperty('--introsize', CFG.introSize+'px'); }
function applyLabels(){ const rs=document.documentElement.style;
  rs.setProperty('--labelfg', hex6(CFG.labelFg));                                        // text colour: always in effect
  rs.setProperty('--labelbg', CFG.labelBox ? hex6(CFG.labelBg) : 'transparent');          // chip bg: only when the chip is on
  rs.setProperty('--leaderstroke', CFG.labelBox ? hex6(CFG.labelBg) : 'var(--fg)'); }     // the marker line merges with the chip (same colour)
let leftReady = false, leftTimer = null;
function armLeft(){ leftReady = false; clearTimeout(leftTimer); leftTimer = setTimeout(function(){ leftReady = true; }, CFG.leftDelay*1000); }
function applyLeft(){ const el = document.getElementById('leftblock'); if (!el) return;
  el.style.width = CFG.leftW+'px'; el.style.fontSize = CFG.leftFont+'px';
  el.style.background = rgbaHex(CFG.leftBg, CFG.leftAlpha);
  el.style.backdropFilter = el.style.webkitBackdropFilter = 'blur('+CFG.leftBlur+'px)';
  el.style.setProperty('--lbtag', hex6(CFG.leftTagCol));
  el.style.setProperty('--lbname', hex6(CFG.leftName));
  if (MOB) el.style.height = CFG.cardH+'vh'; }
function applyCard(){ const el = document.getElementById('jlogo'); if (!el) return;
  el.style.background = rgbaHex(CFG.cardBg, CFG.cardAlpha);
  el.style.backdropFilter = el.style.webkitBackdropFilter = CFG.cardBlur > 0 ? 'blur('+CFG.cardBlur+'px)' : 'none';
  el.style.setProperty('--wmbase', hex6(CFG.wmBase)); el.style.setProperty('--wmdark', hex6(CFG.wmDark));
  const wm = el.querySelector('.wordmark'); if (wm) wm.style.opacity = CFG.wmOp;
  const hm = document.getElementById('heroMark'); if (hm) hm.style.opacity = CFG.logoOp; }
function applyCardSize(){                               // the homepage's logo : name : gap = 210 : 50 : 5
  const el = document.getElementById('jlogo'); if (!el) return;
  const w = Math.min(CFG.logoW, innerWidth * 0.42), k = w / 210;
  const hm = el.querySelector('.hero__mark'), wm = el.querySelector('.wordmark');
  if (hm) hm.style.width = w.toFixed(1) + 'px';
  if (wm) wm.style.fontSize = (50 * k).toFixed(2) + 'px';
  el.style.gap = (5 * k).toFixed(2) + 'px'; }
function applyShadow(){ window.ERATOST_SUNSHADOW = { fadeMarks: CFG.shadowFade, darkness: CFG.shadowDark }; }
function applySections(){ const rs = document.documentElement.style;
  rs.setProperty('--sec-bg', rgbaHex(CFG.secBg, CFG.secAlpha)); rs.setProperty('--sec-blur', CFG.secBlur + 'px');
  rs.setProperty('--sec-text', hex6(CFG.secText)); rs.setProperty('--sec-muted', hex6(CFG.secMuted));
  rs.setProperty('--sec-gap', CFG.secGap + 'px'); rs.setProperty('--holdvh', CFG.holdVh + 'vh'); }
function applyLogo(){ if (!window.EratostLoader) return;
  EratostLoader.configure({ still_color: hex6(CFG.logoStill), moving_color: hex6(CFG.logoMove), hub: hex6(CFG.logoMove), ring: hex6(CFG.logoRing) });
  const m = document.getElementById('heroMark'); if (m) m.innerHTML = EratostLoader.svg('', { gradient: true }); }
function applyFrames(){ const bg = rgbaHex(CFG.f0Bg, CFG.f0Alpha), bl = 'blur('+CFG.f0Blur+'px) saturate(1.3)';   // glassiness: frame-0 card + the frame-1 search rect only
  const set = el => { if (el){ el.style.background = bg; el.style.backdropFilter = el.style.webkitBackdropFilter = bl; } };
  set(document.getElementById('frame0')); set(document.getElementById('framed'));
  document.getElementById('frame0').style.borderRadius = CFG.f0Radius + 'px';
  document.getElementById('framed').style.borderRadius = CFG.fdRadius + 'px';
  set(document.getElementById('frame1')); }   // glass on #frame1 itself, so its own transform doesn't kill the blur
function applyNav(){ const el = document.getElementById('nav'); if (!el) return;
  const rs = document.documentElement.style;
  rs.setProperty('--brand-a', hex6(CFG.navBrandA)); rs.setProperty('--brand-b', hex6(CFG.navBrandB));
  rs.setProperty('--nav-solid', rgbaHex(CFG.navBg, Math.max(0.94, CFG.navAlpha))); }
function applyOverlay(){ const rs = document.documentElement.style;
  rs.setProperty('--h2col', hex6(CFG.h2Col));
  rs.setProperty('--endcol', hex6(CFG.endTextCol));
  rs.setProperty('--navtext', hex6(CFG.navTextCol));
  rs.setProperty('--navhover', hex6(CFG.navHover));
  rs.setProperty('--tshadow', CFG.textShadow ? '0 2px 12px rgba(0,0,0,.5)' : 'none');
  const jl = document.getElementById('jlogo'); if (jl) jl.classList.toggle('nocard', !CFG.cardShow); }
function mobY(y){                                       // phone end frame: map the 5.5%..96.5% layout into nav-bottom..bottom
  const H = innerHeight, nb = document.getElementById('navwrap').getBoundingClientRect().bottom, g = 0.025*H;
  const k = (H - nb - 2*g) / (0.91*H); return nb + g + (y - 0.055*H) * k; }
function fitH2(){ const h2 = document.getElementById('h2banner'); if (!h2) return;
  h2.style.fontSize = ''; const w = h2.scrollWidth, max = innerWidth * 0.94;
  if (w > max) h2.style.fontSize = (parseFloat(getComputedStyle(h2).fontSize) * max / w).toFixed(1) + 'px'; }
function applyH2Pos(){ if (MOB) return; const el = document.getElementById('h2banner'); if (el){ el.style.left = CFG.h2Left+'vw'; el.style.top = CFG.h2Top+'vh'; } }   // web only; mobile keeps its own corner
function applyQuote(){ const stroke = (Math.max(0, CFG.quoteWeight - 400) / 400 * 0.55).toFixed(3);   // faux-bold via text-stroke, so weight is continuous on Cutive Mono (which has no real bold)
  document.querySelectorAll('#leftblock .lb-tag, #leftblock .lb-name').forEach(el => {
    el.style.fontWeight = '400'; el.style.webkitTextStroke = el.style.textStroke = stroke+'px currentColor'; });
  const q = document.querySelector('#leftblock .lb-tag'); if (q) q.style.fontSize = CFG.quoteFont+'px'; }
function applyDivider(){
  if (MOB){ const b=document.querySelector('#leftblock .lb-brand'), q=document.querySelector('#leftblock .lb-tag');   // phone: slide the split; each side stays centred in its own space
    if (b) b.style.flexGrow = Math.max(0.05, 1 + CFG.dividerPos/60);
    if (q) q.style.flexGrow = Math.max(0.05, 1 - CFG.dividerPos/60); }
  else { const lm = document.querySelector('#leftblock #leftmark'); if (lm) lm.style.marginBottom = CFG.dividerPos+'px'; } }   // web: gap between the logo and the 'Eratost' text
function ramp(t) {
  const r = CFG.ramp, n = r.length - 1;
  t = Math.max(0, Math.min(1, t)) * n;
  const i = Math.min(n - 1, Math.floor(t)), f = t - i, a = r[i], b = r[i+1];
  return [a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f, a[2]+(b[2]-a[2])*f];
}

// ---- grid geometry (rebuilt when density / depth change) ----
let NX, NZ, N, gxCol, gzRow, sinX, cosZ, positions, colors, lineColors, field, posAttr, colAttr, lineColAttr;
let surf, grid, dxCell, dzCell, Zn;
function buildGrid() {
  if (surf) { scene.remove(surf); surf.geometry.dispose(); }
  if (grid) { scene.remove(grid); grid.geometry.dispose(); }
  NX = CFG.NX;
  Rclear = CFG.clearR;
  Zn = CFG.WZ * 0.5;                       // near edge (+)
  const Zf = -CFG.gridDepth;               // far edge (−), extends toward the top of the view
  const depth = Zn - Zf;
  dxCell = CFG.WX / (NX - 1);
  NZ = Math.max(8, Math.round(depth / dxCell) + 1);   // keep cells ~square
  CFG.NZ = NZ;
  dzCell = depth / (NZ - 1);
  N = NX * NZ;
  gxCol = new Float32Array(NX); for (let i = 0; i < NX; i++) gxCol[i] = (i/(NX-1) - 0.5) * CFG.WX;
  gzRow = new Float32Array(NZ); for (let j = 0; j < NZ; j++) gzRow[j] = Zn - j * dzCell;
  sinX = new Float32Array(NX); cosZ = new Float32Array(NZ);
  positions = new Float32Array(N*3); colors = new Float32Array(N*3);
  lineColors = new Float32Array(N*3); field = new Float32Array(N);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const k = j*NX + i; positions[k*3] = gxCol[i]; positions[k*3+2] = gzRow[j];
  }
  baseArr = new Float32Array(N);                   // persistent knowledge peaks (minus the pin's clearing)
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const k = j*NX+i; let v = peakDensityAt(gxCol[i], gzRow[j]);
    const dp = Math.hypot(gxCol[i]-PPIN.x, gzRow[j]-PPIN.z);
    if (dp < Rclear) { const m = dp/Rclear; v *= m*m*(3-2*m); }     // smooth (smoothstep) clearing around the pin
    baseArr[k] = v;
  }
  { let bD=-1, bi=0, bj=0;                                          // static "high knowledge density" = densest seeded cell
    for (let j=0;j<NZ;j++) for (let i=0;i<NX;i++){ if (baseArr[j*NX+i] > bD){ bD=baseArr[j*NX+i]; bi=i; bj=j; } }
    PEAK_HI = { x: gxCol[bi], z: gzRow[bj] }; }
  posAttr = new THREE.BufferAttribute(positions, 3);
  colAttr = new THREE.BufferAttribute(colors, 3);
  lineColAttr = new THREE.BufferAttribute(lineColors, 3);

  const surfIndex = [];
  for (let j = 0; j < NZ-1; j++) for (let i = 0; i < NX-1; i++) {
    const a = j*NX+i, b = j*NX+i+1, c = (j+1)*NX+i, d = (j+1)*NX+i+1;
    surfIndex.push(a, c, b, b, c, d);
  }
  const surfGeo = new THREE.BufferGeometry();
  surfGeo.setAttribute('position', posAttr); surfGeo.setAttribute('color', colAttr); surfGeo.setIndex(surfIndex);
  surf = new THREE.Mesh(surfGeo, new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
  surf.frustumCulled = false; scene.add(surf);

  const lineIndex = [];
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX-1; i++) lineIndex.push(j*NX+i, j*NX+i+1);
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ-1; j++) lineIndex.push(j*NX+i, (j+1)*NX+i);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', posAttr); lineGeo.setAttribute('color', lineColAttr); lineGeo.setIndex(lineIndex);
  grid = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ vertexColors: true }));
  grid.renderOrder = 1; grid.frustumCulled = false; scene.add(grid);
}

function applyCamera() {
  const t = CFG.elevDeg*Math.PI/180, a = CFG.azimDeg*Math.PI/180, r = CFG.radius * VIEWK;
  camera.position.set(r*Math.cos(t)*Math.sin(a), r*Math.sin(t), r*Math.cos(t)*Math.cos(a));
  camera.lookAt(0, CFG.targetY, 0); camera.fov = CFG.fov; camera.updateProjectionMatrix();
}
function applyFog() { scene.fog.near = CFG.fogNear * VIEWK; scene.fog.far = CFG.fogFar * VIEWK; }

// ---------- research-journey: pre-seeded knowledge peaks + a random pin in a clearing ----------
const PEAKS = [ {x:-4.5, z:-1.8, s:2.1, a:1.0},    // main peak
                {x:-2.3, z:-3.4, s:1.25, a:0.5},   // sub-bump on its shoulder
                {x:7.2, z:4.6, s:1.7, a:0.4} ];     // a far, slight bump
let Rclear = 4.6;
let PPIN = {x:0,z:3}, PPEAK = PEAKS[0], MID = {x:0,z:0}, baseArr = new Float32Array(1), PEAK_SUMMIT = {x:0,z:0}, MARK_PT = {x:0,z:0}, PEAK_HI = {x:0,z:0};
let routeLen = 1, DIR = {x:1,z:0}, PHI = 0;   // peak->pin axis + the azimuth that puts the peak on screen-left
let gUnd = 1, gTerr = 1, gHideSurf = 0, gDim = 0, anchored = false, sSmooth = 0, terrK = 1, sAll = 0, destShow = 0, rev2 = 0, hovRev = 0, hovStart = 0;   // rev2 = frame-2 reveal; hovStart = when active hover began (for the H2 hold)
function peakDensityAt(x, z) { let v=0; for (const p of PEAKS){ const dx=x-p.x, dz=z-p.z; v += p.a*Math.exp(-(dx*dx+dz*dz)/(2*p.s*p.s)); } return v; }
function initJourney() {
  const ang = (-55 + Math.random()*110) * Math.PI/180, d = 5 + Math.random()*2;   // front arc, not too close/far
  PPIN = { x: Math.sin(ang)*d, z: 3.2 + Math.cos(ang)*1.4 };
  PPEAK = PEAKS[0]; let best = 1e9;
  for (const p of PEAKS) { const dd = (p.x-PPIN.x)**2 + (p.z-PPIN.z)**2; if (dd < best){ best = dd; PPEAK = p; } }
  MID = { x:(PPEAK.x+PPIN.x)/2, z:(PPEAK.z+PPIN.z)/2 };
  setAxis();
}
function setAxis() {
  MID = { x:(PPEAK.x+PPIN.x)/2, z:(PPEAK.z+PPIN.z)/2 };
  const dx = PPIN.x-PPEAK.x, dz = PPIN.z-PPEAK.z; routeLen = Math.hypot(dx,dz) || 1;
  DIR = { x: dx/routeLen, z: dz/routeLen };
  PHI = Math.atan2(-DIR.z, DIR.x) * 180/Math.PI;   // camera azimuth (deg) that aligns peak->pin to screen-right
}
// when the scroll starts, lock the route: find the dominant nearby peak's summit (incl. user-made hills),
// then start the route where the density first drops to a fixed contour on the way to the pin
// nearest high-density region to the pin (updates live as the user builds hills)
function findNearestPeak() {
  let bestScore=-1e9, bx=PEAK_SUMMIT.x, bz=PEAK_SUMMIT.z, maxD=-1, mx=bx, mz=bz;
  for (let j=0;j<NZ;j++) for (let i=0;i<NX;i++){ const x=gxCol[i], z=gzRow[j], dp=Math.hypot(x-PPIN.x, z-PPIN.z);
    if (dp<=Rclear || dp>18) continue;
    const D=baseArr[j*NX+i]+field[j*NX+i];
    if (D>maxD){ maxD=D; mx=x; mz=z; }
    if (D>0.4){ const score = D - 0.06*dp; if (score>bestScore){ bestScore=score; bx=x; bz=z; } }   // high AND near
  }
  PEAK_SUMMIT = bestScore>-1e9 ? {x:bx, z:bz} : {x:mx, z:mz};
  // MARK_PT = nearest above-cutoff dot to the pin, kept clear of the static high-density marker
  let mkBest=1e9, mkx=PEAK_SUMMIT.x, mkz=PEAK_SUMMIT.z, mkFound=false;
  for (let i=0;i<CFG.dotCount;i++){ const x=dotXZ[i][0], z=dotXZ[i][1], dp=Math.hypot(x-PPIN.x, z-PPIN.z);
    if (dp>Rclear && Math.hypot(x-PEAK_HI.x, z-PEAK_HI.z) > 2.5 && totalDensityAt(x,z) >= CFG.contour && dp<mkBest){ mkBest=dp; mkx=x; mkz=z; mkFound=true; }
  }
  MARK_PT = mkFound ? {x:mkx, z:mkz} : PEAK_SUMMIT;
}
function anchorJourney() {
  findNearestPeak();
  PPEAK = { x: MARK_PT.x, z: MARK_PT.z };   // start the route at the marked prior-knowledge point
  setAxis();
}

if (window.LKG_PRE) window.LKG_PRE(CFG, PEAKS);   // scicoagent.com: the page may adjust CFG / PEAKS before the grid is built
initJourney(); applyRamp(); applyColors(); applyText(); buildGrid(); computeViewK(); applyCamera(); applyFog();

// ---- cursor -> ground point ----
const raycaster = new THREE.Raycaster();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const ndc = new THREE.Vector2(); const hitPt = new THREE.Vector3();
let hovering = false, mx = 0, my = 0, lastMove = 0;
const tagEl = document.getElementById('tag'); let HOVER_OP = 0;   // >0 while the Hover step title shows
function onMove(cx, cy, target) {
  mx = cx; my = cy; lastMove = performance.now();
  if (target && target.closest && target.closest('#panel, #toggle, #navwrap, #site, .no-land')) { hovering = false; return; }
  ndc.x = (cx/innerWidth)*2 - 1; ndc.y = -(cy/innerHeight)*2 + 1;
  raycaster.setFromCamera(ndc, camera);
  hovering = !!raycaster.ray.intersectPlane(groundPlane, hitPt);
  if (hovering) fadeHint();
}
addEventListener('mousemove', e => onMove(e.clientX, e.clientY, e.target));
addEventListener('mouseleave', () => hovering = false);
let hintGone = false;
function fadeHint() { if (hintGone) return; hintGone = true; const h = document.getElementById('hint'); if (h) h.style.opacity = 0; }
setTimeout(fadeHint, 8000);

// ---------- research-journey path ribbon + scroll choreography ----------
const clamp01 = x => x<0?0:x>1?1:x;
const smooth = x => { x=clamp01(x); return x*x*(3-2*x); };
const A_J = 0.56;
const DENS_T0 = 0.105, DENS_D = 0.14; let DENS_K = -1;   // the density step: after the intro card, before frame 1                                      // the research-journey (frame 3+) starts here; frames 0-2 are the interactive-landscape intro
const F1TEXT = 'Does X cause Y?';            // frame 1 search text (typed with scroll)
const isTouch = (window.matchMedia && matchMedia('(hover: none)').matches);
{ let x0 = 0, y0 = 0, sy0 = 0, t0 = 0, off = null;
  addEventListener('touchstart', e => { const t = e.touches[0]; if (!t) return; x0 = t.clientX; y0 = t.clientY; sy0 = scrollY; t0 = performance.now(); }, { passive: true });
  addEventListener('touchend', e => { const t = e.changedTouches[0]; if (!t) return;
    if (Math.hypot(t.clientX - x0, t.clientY - y0) > 10 || Math.abs(scrollY - sy0) > 3 || performance.now() - t0 > 600) return;   // a swipe / scroll / long press
    onMove(t.clientX, t.clientY, e.target); clearTimeout(off); off = setTimeout(() => { hovering = false; }, 1500); }, { passive: true }); }
const lerp = (a,b,t) => a+(b-a)*t;
const SPACE = document.getElementById('scrollspace');
function storyEnd() { return 0; }   // scicoagent.com: no scroll story; the page starts where Eratost's story ends
function scrollP() { return 0; }   // scicoagent.com: the story stays at its opening state (the interactive landscape)
let STORY_OFF = 0, VIEW_OFF = 0, END_SHIFT = 0, KREV = 0;                        // px the end frame has scrolled up; the 3D view follows it only up to
                                                        // gridStop screens, then stays, so the flat grid runs behind the page
function updateStoryOffset(){ const hold = document.getElementById('storyhold').offsetHeight;
  STORY_OFF = Math.max(0, scrollY - storyEnd() - hold);
  VIEW_OFF = Math.min(STORY_OFF, CFG.gridStop * innerHeight);
  document.getElementById('story').style.transform = STORY_OFF > 0 ? 'translateY(' + (-STORY_OFF) + 'px)' : 'none';
  // the 3D view scrolls by the same amount (the road and the landscape move up with the card)
  if (MOB) return;                                      // phones: the journey's own view offset adds STORY_OFF
  const offY = VIEW_OFF - END_SHIFT * KREV;             // END_SHIFT: the last frame moved down (equal gaps)
  if (offY !== 0) camera.setViewOffset(innerWidth, innerHeight, 0, offY, innerWidth, innerHeight);
  else if (camera.view && camera.view.enabled) camera.clearViewOffset(); }
function balanceEnd(){                                 // desktop: nudge until gap(nav -> verb) = gap(name -> bottom)
  if (MOB || KREV < 0.98 || STORY_OFF > 0) return;
  const nb = document.getElementById('navwrap').getBoundingClientRect().bottom;
  const top = document.getElementById('jverb').getBoundingClientRect().top;
  const wm = document.querySelector('#jlogo .wordmark'); if (!wm) return;
  const bot = wm.getBoundingClientRect().bottom, d = ((innerHeight - bot) - (top - nb)) / 2;
  END_SHIFT = Math.max(-240, Math.min(240, END_SHIFT + d * 0.2)); }

const seg = (s,a,b) => smooth(clamp01((s-a)/(b-a)));
const M = 80;
const Lbar = MOB ? 10 : 16, FLATY = 0.12;   // phone: short vertical bar, so there is room below it for 'with' + the Eratost card
const pathPos = new Float32Array(M*2*3), pathCol = new Float32Array(M*2*3);
const pathPosAttr = new THREE.BufferAttribute(pathPos,3), pathColAttr = new THREE.BufferAttribute(pathCol,3);
const pathGeo = new THREE.BufferGeometry();
pathGeo.setAttribute('position', pathPosAttr); pathGeo.setAttribute('color', pathColAttr);
const pIdx=[]; for (let i=0;i<M-1;i++){ const a=i*2; pIdx.push(a,a+1,a+2, a+1,a+3,a+2); }
pathGeo.setIndex(pIdx);
const pathMesh = new THREE.Mesh(pathGeo, new THREE.MeshBasicMaterial({ vertexColors:true, side:THREE.DoubleSide,
  transparent:true, opacity:0.98, depthTest:false, depthWrite:false }));   // drawn over the terrain (no contour overlap)
pathMesh.renderOrder = 5; pathMesh.frustumCulled = false; pathMesh.visible = false; scene.add(pathMesh);
// road-style dashed edge lines (two, inset from the edges)
const dashPosL = new Float32Array(M*3), dashPosR = new Float32Array(M*3);
const dashGeoL = new THREE.BufferGeometry(); dashGeoL.setAttribute('position', new THREE.BufferAttribute(dashPosL,3));
const dashGeoR = new THREE.BufferGeometry(); dashGeoR.setAttribute('position', new THREE.BufferAttribute(dashPosR,3));
const dashMat = new THREE.LineDashedMaterial({ color: CFG.dashCol, dashSize: CFG.dashSize, gapSize: CFG.dashGap, transparent:true, depthTest:false, depthWrite:false });
const dashL = new THREE.Line(dashGeoL, dashMat), dashR = new THREE.Line(dashGeoR, dashMat);
dashL.renderOrder = dashR.renderOrder = 6; dashL.frustumCulled = dashR.frustumCulled = false;
dashL.visible = dashR.visible = false; scene.add(dashL); scene.add(dashR);
function updatePathColors(){ const c1=toRGB(CFG.colMot), c2=toRGB(CFG.colRes), c3=toRGB(CFG.colCon);
  for (let i=0;i<M;i++){ const u=i/(M-1), c=u<1/3?c1:(u<2/3?c2:c3); for (const o of [0,1]){ const k=(i*2+o)*3; pathCol[k]=c[0]; pathCol[k+1]=c[1]; pathCol[k+2]=c[2]; } }
  pathColAttr.needsUpdate = true;
}
function applyPath(){ dashMat.color.setHex(CFG.dashCol); dashMat.dashSize=CFG.dashSize; dashMat.gapSize=CFG.dashGap; dashMat.needsUpdate=true; updatePathColors(); }
updatePathColors();

// spinning-disk markers (3D, so they are occluded by hills and glide with the scene)
function makeDisk(color, r){
  const g = new THREE.Group();
  const a1 = new THREE.Mesh(new THREE.RingGeometry(r*0.82, r, 56, 1, 0, Math.PI*1.5),
    new THREE.MeshBasicMaterial({ color, transparent:true, opacity:0.9, side:THREE.DoubleSide, depthTest:false, depthWrite:false }));
  const a2 = new THREE.Mesh(new THREE.RingGeometry(r*0.4, r*0.5, 44, 1, 0, Math.PI*1.1),
    new THREE.MeshBasicMaterial({ color, transparent:true, opacity:0.7, side:THREE.DoubleSide, depthTest:false, depthWrite:false }));
  a1.rotation.x = a2.rotation.x = -Math.PI/2;
  g.add(a1); g.add(a2); g.userData = { a1, a2 }; g.renderOrder = 5; scene.add(g);
  return g;
}
const diskPin = makeDisk(0x3f9e63, 1.2);
diskPin.userData.a1.material.depthTest = diskPin.userData.a2.material.depthTest = true;   // occluded by hills
const pinDot = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16),
  new THREE.MeshBasicMaterial({ color: 0x3f9e63, depthTest:true, depthWrite:false, transparent:true }));
pinDot.renderOrder = 7; diskPin.add(pinDot);
// alternative destination marker: a 3D location-pin (teardrop) standing on the surface
function makePin(color){
  const m = new THREE.MeshBasicMaterial({ color, depthTest:true, depthWrite:false });
  const g = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.15, 24), m); cone.rotation.x = Math.PI; cone.position.y = 0.575;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 16), m); head.position.y = 1.05;
  g.add(cone); g.add(head); g.renderOrder = 7; return g;
}
const pinShape = makePin(0x3f9e63); pinShape.visible = false; diskPin.add(pinShape);
const startCap = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16),
  new THREE.MeshBasicMaterial({ color: CFG.colMot, depthTest:false, depthWrite:false }));   // always on top (like the path), so the end-frame hill can't bury the source dot
startCap.renderOrder = 7; startCap.visible = false; scene.add(startCap);
function applyXray(){ const dt = !CFG.xray;   // xray=1: draw the path + source dot over the hills (old look); 0: let the hills occlude them
  pathMesh.material.depthTest = dt; pathMesh.material.needsUpdate = true;
  dashMat.depthTest = dt; dashMat.needsUpdate = true;
  startCap.material.depthTest = dt; startCap.material.needsUpdate = true; }
// sampled dots = "prior knowledge" — denser where knowledge density is higher; sit on the surface, occluded by hills
const NMAX = 1600, dotXZ = [];
for (let i=0;i<NMAX;i++) dotXZ.push([ (Math.random()*2-1)*13, (Math.random()*2-1)*9 ]);
const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 14, 10),
  new THREE.MeshBasicMaterial({ depthTest:true, depthWrite:true }), NMAX);
dots.frustumCulled = false; scene.add(dots);
const _dm = new THREE.Matrix4(), _dq = new THREE.Quaternion(), _ds = new THREE.Vector3(), _dp = new THREE.Vector3(), _dcol = new THREE.Color();
function updateDots(t){
  const DC = toRGB(CFG.dotCol), n = CFG.dotCount;                  // dots (density); the source dot is the path start cap
  for (let i=0;i<NMAX;i++){ const x=dotXZ[i][0], z=dotXZ[i][1];
    let a = 0;
    if (i < n){ let D = totalDensityAt(x,z)*gTerr;
      if (Math.hypot(x-PPIN.x, z-PPIN.z) < Rclear*0.8) D = 0;      // no prior knowledge inside the pin's clearing
      if (Math.hypot(x-MARK_PT.x, z-MARK_PT.z) < 0.4) D = 0;       // clear the spot under the source start cap (one dot only)
      a = Math.min(1, Math.pow(Math.max(0, D - CFG.dotCut), CFG.alphaExp) * CFG.alphaMult) * (1 - gDim);   // points appear only where density clears dotCut, so hovering spawns points and decay removes them
    }
    if (a > 0.05){ _dp.set(PPIN.x + terrK*(x-PPIN.x), surfaceY(x,z,t) + 0.06, PPIN.z + terrK*(z-PPIN.z)); _ds.setScalar(1); _dm.compose(_dp, _dq, _ds);
      _dcol.setRGB(BG[0]+(DC[0]-BG[0])*a, BG[1]+(DC[1]-BG[1])*a, BG[2]+(DC[2]-BG[2])*a); }
    else { _dm.makeScale(0.0001, 0.0001, 0.0001); _dcol.setRGB(BG[0], BG[1], BG[2]); }
    dots.setMatrixAt(i, _dm); dots.setColorAt(i, _dcol);
  }
  dots.instanceMatrix.needsUpdate = true; if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
}
// "Prior knowledge" marker: two rotating disks that lie on the hill surface
const markDisk = makeDisk(0xa85049, 1.2);
markDisk.userData.a1.material.depthTest = markDisk.userData.a2.material.depthTest = true;
markDisk.renderOrder = 4;
function setDiskOpacity(d,o){ d.userData.a1.material.opacity=o; d.userData.a2.material.opacity=o*0.8; }
function setLine(ln,x1,y1,x2,y2,op){ ln.setAttribute('x1',x1); ln.setAttribute('y1',y1); ln.setAttribute('x2',x2); ln.setAttribute('y2',y2); ln.style.opacity = op; }
function setLeader(el, fx, fy, x1, x2, ly, op){     // slope from the marker, then a horizontal line UNDER the text
  el.setAttribute('d', `M ${fx} ${fy} L ${x1} ${ly} L ${x2} ${ly}`);
  el.style.opacity = op;
}
function placeLabel(lab, ln, fx, fy, fade){
  const off = MOB ? 70 : 118, up = MOB ? 40 : 46;
  const toRight = fx < innerWidth*0.62;                 // put the label on the side that has room
  let lx = fx + (toRight ? off : -off), ly = fy - up;
  lab.style.transform = `translate(${lx}px,${ly}px) translate(${toRight?'0':'-100%'},-50%)`;
  lab.style.opacity = fade;
  let r = lab.getBoundingClientRect();
  // keep the chip on-screen (phones clip easily); on a phone also hold it below the top intro card
  const PAD = 6, topBound = MOB ? Math.min(innerHeight*0.36, 250) : PAD;
  let ddx = 0, ddy = 0;
  if (r.left < PAD) ddx = PAD - r.left; else if (r.right > innerWidth-PAD) ddx = (innerWidth-PAD) - r.right;
  if (r.top < topBound) ddy = topBound - r.top; else if (r.bottom > innerHeight-PAD) ddy = (innerHeight-PAD) - r.bottom;
  if (ddx || ddy){ lx += ddx; ly += ddy;
    lab.style.transform = `translate(${lx}px,${ly}px) translate(${toRight?'0':'-100%'},-50%)`;
    r = lab.getBoundingClientRect(); }
  lab._lx = lx; lab._ly = ly; lab._toRight = toRight; lab._fx = fx; lab._fy = fy; lab._ln = ln;   // kept so a later de-collision pass can move the chip and redraw its leader
  const lineY = r.bottom;   // flush: the horizontal line touches the chip's bottom edge
  setLeader(ln, fx, fy, toRight ? r.left : r.right, toRight ? r.right : r.left, lineY, fade);
}
// push apart any intro chips that overlap (phones, where the peaks can bunch up), then redraw their leaders
function resolveLabelCollisions(labs, fade){
  const boxes = labs.map(lab => ({ lab, r: lab.getBoundingClientRect() })).sort((a,b)=> a.r.top - b.r.top);
  const GAP = CFG.labelGap;
  for (let i=1;i<boxes.length;i++){
    const prev = boxes[i-1].r, cur = boxes[i];
    const hOver = cur.r.left < prev.right && cur.r.right > prev.left;
    if (hOver && cur.r.top < prev.bottom + GAP){
      const dy = (prev.bottom + GAP) - cur.r.top, lab = cur.lab;
      lab._ly += dy;
      lab.style.transform = `translate(${lab._lx}px,${lab._ly}px) translate(${lab._toRight?'0':'-100%'},-50%)`;
      cur.r = lab.getBoundingClientRect();
      setLeader(lab._ln, lab._fx, lab._fy, lab._toRight?cur.r.left:cur.r.right, lab._toRight?cur.r.right:cur.r.left, cur.r.bottom, parseFloat(lab.style.opacity)||0);
    }
  }
}
function placeLabelAtY(lab, ln, fx, fy, yc, pts, fade){   // phone: chip right-aligned at a fixed vertical slot; nudged up if it would cover the source/destination point
  const RGAP = 12, M = 9, minY = (CFG.cardH/100)*innerHeight + 10;
  const place = y => { lab.style.transform = `translate(${innerWidth-RGAP}px,${y}px) translate(-100%,-50%)`; return lab.getBoundingClientRect(); };
  const hits = (r,p) => { if (!p || p.vis===false) return false; const e = M + (p.r||0); return p.x > r.left-e && p.x < r.right+e && p.y > r.top-e && p.y < r.bottom+e; };
  let y = yc, r = place(y), tries = 0;
  while (tries < 60 && pts.some(p => hits(r,p))){ y -= 4; if (y < minY){ y = minY; r = place(y); break; } r = place(y); tries++; }
  lab.style.opacity = fade;
  setLeader(ln, fx, fy, r.left, r.right, r.bottom, fade);
}
function updateIntro(fh, fo, pe, peak, peakH, hi, hiH){   // fh = "your hypothesis"; fo = the other two labels
  const lp=document.getElementById('lab-peak'), lh=document.getElementById('lab-hyp'), lhi=document.getElementById('lab-hi');
  const lnP=document.getElementById('ln-peak'), lnH=document.getElementById('ln-hyp'), lnHi=document.getElementById('ln-hi');
  if (fh < 0.02 && fo < 0.02){ lp.style.opacity=lh.style.opacity=lhi.style.opacity='0'; lnP.style.opacity=lnH.style.opacity=lnHi.style.opacity='0'; return; }
  const a = toScreen(peak.x, peakH, peak.z), h = toScreen(hi.x, hiH, hi.z), b = toScreen(pe[0], pe[1]+0.12, pe[2]);
  if (MOB){
    // fixed vertical slots below the top card (top third = high density, middle = closest prior, lower = your hypothesis),
    // right-aligned, and nudged clear of the source + destination points
    const top = CFG.cardH/100, rem = 1 - top, H = innerHeight;
    const sr = (wx,wy,wz,wr) => { const c=toScreen(wx,wy,wz), e=toScreen(wx+wr,wy,wz); return Math.hypot(e.x-c.x, e.y-c.y); };   // a world radius -> on-screen radius
    const pts = [ {x:a.x, y:a.y, vis:a.vis, r: sr(peak.x,peakH,peak.z, 1.2*CFG.markScale)},    // source point + its disk
                  {x:b.x, y:b.y, vis:b.vis, r: sr(pe[0],pe[1]+0.12,pe[2], 1.2*CFG.pinScale)} ];  // destination point + its disk
    placeLabelAtY(lhi, lnHi, h.x, h.y, (top + 0.10*rem)*H, pts, fo);
    placeLabelAtY(lp,  lnP,  a.x, a.y, (top + 0.50*rem)*H, pts, fo);
    placeLabelAtY(lh,  lnH,  b.x, b.y, (top + 0.70*rem)*H, pts, fh);
  } else {
    placeLabel(lh, lnH, b.x, b.y, fh);     // your hypothesis
    placeLabel(lp, lnP, a.x, a.y, fo);     // closest prior knowledge
    placeLabel(lhi, lnHi, h.x, h.y, fo);   // high knowledge density
    if (fo > 0.02) resolveLabelCollisions([lh, lp, lhi], fo);
  }
}

function clearedDensity(x,z){ let v = peakDensityAt(x,z); const dp = Math.hypot(x-PPIN.x, z-PPIN.z); if (dp < Rclear){ const m=dp/Rclear; v *= m*m*(3-2*m); } return v; }
function totalDensityAt(x,z){ const i=Math.round((x+CFG.WX/2)/dxCell), j=Math.round((Zn-z)/dzCell); let f=0; if (i>=0&&i<NX&&j>=0&&j<NZ) f=field[j*NX+i]; return clearedDensity(x,z)+f; }
function surfaceY(x,z,t){ return totalDensityAt(x,z)*gTerr*CFG.heightScale + CFG.undAmp*0.5*gUnd*(Math.sin(x*0.5 + t*CFG.undSpeed) + Math.cos(z*0.6 - t*CFG.undSpeed*0.9)); }
function surfaceNormal(x,z,t){ const e=0.18; _mn.set(-(surfaceY(x+e,z,t)-surfaceY(x-e,z,t))/(2*e), 1, -(surfaceY(x,z+e,t)-surfaceY(x,z-e,t))/(2*e)).normalize(); return _mn; }
// center of the route at param u: a straight world line peak->pin, scaled to the bar (kLen) and flattened (kFlat).
// Orientation is handled by the CAMERA (azimuth), so the geometry never rotates.
function journeyCenter(u, kLen, kFlat, t){
  const len = lerp(routeLen, Lbar, kLen);
  const cx = PPIN.x + (u-1)*len*DIR.x, cz = PPIN.z + (u-1)*len*DIR.z;   // pin end (u=1) stays fixed at PPIN
  const cy = lerp(surfaceY(cx,cz,t) + 0.05, FLATY, kFlat);   // hugs the surface, then flattens
  return [cx, cy, cz];
}
function updatePath(kLen, kFlat, t, drawMax, PW) {
  const dw = PW*0.70;      // dashes inset from the edges
  const cen=[]; for (let i=0;i<M;i++){ let u=i/(M-1); if (u>drawMax) u=drawMax; cen.push(journeyCenter(u,kLen,kFlat,t)); }
  for (let i=0;i<M;i++){
    const c=cen[i], cp=cen[Math.max(0,i-1)], cn=cen[Math.min(M-1,i+1)];
    let tx=cn[0]-cp[0], tz=cn[2]-cp[2]; const tl=Math.hypot(tx,tz)||1; tx/=tl; tz/=tl;
    const nx=-tz, nz=tx, a=i*2, b=i*2+1;
    pathPos[a*3]=c[0]+nx*PW; pathPos[a*3+1]=c[1]; pathPos[a*3+2]=c[2]+nz*PW;
    pathPos[b*3]=c[0]-nx*PW; pathPos[b*3+1]=c[1]; pathPos[b*3+2]=c[2]-nz*PW;
    dashPosL[i*3]=c[0]+nx*dw; dashPosL[i*3+1]=c[1]+0.02; dashPosL[i*3+2]=c[2]+nz*dw;
    dashPosR[i*3]=c[0]-nx*dw; dashPosR[i*3+1]=c[1]+0.02; dashPosR[i*3+2]=c[2]-nz*dw;
  }
  pathPosAttr.needsUpdate = true;
  dashGeoL.attributes.position.needsUpdate = true; dashGeoR.attributes.position.needsUpdate = true;
  dashL.computeLineDistances(); dashR.computeLineDistances();
}
const _v = new THREE.Vector3();
const _T = new THREE.Vector3(), _P = new THREE.Vector3(), _N = new THREE.Vector3(), _UP0 = new THREE.Vector3(0,0,1);
const _UPY = new THREE.Vector3(0,1,0), _mn = new THREE.Vector3();
function toScreen(x,y,z){ _v.set(x,y,z).project(camera); return { x:(_v.x*0.5+0.5)*innerWidth, y:(-_v.y*0.5+0.5)*innerHeight + VIEW_OFF, vis:_v.z<1 }; }
function setCamera(elev,azim,radius,tx,ty,tz){
  const t=elev*Math.PI/180, a=azim*Math.PI/180;
  camera.position.set(tx+radius*Math.cos(t)*Math.sin(a), ty+radius*Math.sin(t), tz+radius*Math.cos(t)*Math.cos(a));
  camera.lookAt(tx,ty,tz); camera.fov=CFG.fov; camera.updateProjectionMatrix();
}
function setJLabel(id,u,kLen,kFlat,t,show){ const p=journeyCenter(u,kLen,kFlat,t), s=toScreen(p[0],p[1],p[2]), el=document.getElementById(id);
  el.style.transform = MOB ? 'translate('+(s.x+34)+'px,'+s.y+'px) translate(0,-50%)'      // phone: horizontal label, set off to the right of the vertical strip
                           : 'translate('+s.x+'px,'+(s.y+26)+'px) translate(-50%,0)';
  el.style.opacity=(show && s.vis)?1:0; }
function updateJourney(s, t) {
  const kDraw = seg(s,0.02,0.3);               // route grows from peak to pin (after anchoring)
  const kPan  = seg(s,0,0.3);                   // target pans 0 -> midpoint
  const kRot  = seg(s,0.12,0.5);                // azimuth -> peak on the left (BEFORE the top view)
  const kTilt = seg(s,0.5,0.8);                 // tilt to (near) top-down
  const kFlat = seg(s,0.78,0.9);                // terrain -> flat
  const kLen  = seg(s,0.78,0.9);                // route length -> bar length
  const kZoom = seg(s,0.82,0.9);                // zoom in; strip full & centred by ~0.9
  const kReveal = seg(s,0.9,1.0);               // then: raise slightly + reveal verb / with / Eratost card
  let radius = lerp(17.2, 24, kTilt); radius = lerp(radius, 18, kZoom); radius *= VIEWK;
  const curLen = lerp(routeLen, Lbar, kLen);
  const barCx = PPIN.x - 0.5*curLen*DIR.x, barCz = PPIN.z - 0.5*curLen*DIR.z;   // centre of the (growing) bar
  const upShift = (MOB ? 0 : CFG.endRaise) * kReveal;   // raise the strip only in the reveal phase (tunable); kept flat on phones (vertical layout)
  let azim = PHI*kRot;
  const kVert = MOB ? seg(s, 0.72, 0.92) : 0;   // phone: stand the strip up (an extra quarter-turn) so it reads vertically at the end
  azim += 90*kVert;
  if (MOB){ if (kVert > 0.001 || VIEW_OFF > 0) camera.setViewOffset(innerWidth, innerHeight, 0.16*innerWidth*kVert, 0.08*innerHeight*kVert + VIEW_OFF - (mobY(innerHeight*0.42) - innerHeight*0.42)*kVert, innerWidth, innerHeight);   // nudge the view left + up: strip sits left-of-centre and higher, clearing space below for 'with' + card
            else camera.clearViewOffset(); }
  setCamera(lerp(23,88,kTilt), azim, radius, kPan*barCx - DIR.z*upShift, CFG.targetY, kPan*barCz + DIR.x*upShift);
  // stretch the terrain (surface, grid, dots) along the path axis about the pin, by the bar/route ratio,
  // so BOTH the source peak and the destination clearing stay attached to the path's two ends as it grows.
  { terrK = curLen / routeLen;   // uniform horizontal zoom about the pin: both ends stay attached AND grid cells stay square (no stretch); height unscaled
    const ox = PPIN.x*(1-terrK), oz = PPIN.z*(1-terrK);
    surf.scale.set(terrK,1,terrK); surf.position.set(ox,0,oz);
    grid.scale.set(terrK,1,terrK); grid.position.set(ox,0,oz); }   // dots are relocated per-instance in updateDots (so their shape isn't distorted)
  const effW = lerp(CFG.pathW0, CFG.pathW1, seg(s, 0.35, 1.0));   // thin at the start, ~wide at the end
  pathMesh.visible = dashL.visible = dashR.visible = s > 0.01;
  updatePath(kLen, kFlat, t, s < 0.32 ? kDraw : 1, effW);
  const pe = journeyCenter(1,kLen,kFlat,t);
  const jFade = 1 - seg(s, 0.06, 0.19);                                   // labels start fading ~2-2.5 scrolls after appearing and are gone by ~2/3 of the path
  const hypF = seg(sAll, 0.31, 0.35) * jFade;                             // "your hypothesis" (+ dest ring): appears as the search card becomes the dot
  const othF = seg(rev2, 0.5, 1.0) * jFade;                               // the other two labels fade in only AFTER the H2 has gone (rev2 > 0.5)
  // ring the peak at the fixed density contour (the level the route starts from), encircling the whole peak
  updateDots(t);                                           // scattered dots = sampled prior knowledge
  const markY = surfaceY(MARK_PT.x, MARK_PT.z, t);         // disks lifted along the surface normal (clear of bumps)
  const mN = surfaceNormal(MARK_PT.x, MARK_PT.z, t);
  markDisk.position.set(MARK_PT.x + mN.x*0.2, markY + mN.y*0.2, MARK_PT.z + mN.z*0.2);
  markDisk.quaternion.setFromUnitVectors(_UPY, mN);
  markDisk.userData.a1.scale.setScalar(CFG.markScale); markDisk.userData.a2.scale.setScalar(CFG.markScale);
  markDisk.userData.a1.material.color.setHex(CFG.markCol); markDisk.userData.a2.material.color.setHex(CFG.markCol);
  markDisk.visible = othF > 0.02; setDiskOpacity(markDisk, othF*0.9);
  markDisk.userData.a1.rotation.z = t*0.6; markDisk.userData.a2.rotation.z = -t*0.9;
  const markH = markY + 0.1;
  const hiH = surfaceY(PEAK_HI.x, PEAK_HI.z, t) + 0.1;     // "high knowledge density" label only (no disk)
  diskPin.position.set(pe[0], pe[1]+0.03, pe[2]);
  setDiskOpacity(diskPin, hypF*0.85);                      // dest ring appears with "your hypothesis"
  const usePin = CFG.pinStyle >= 0.5;                       // dot vs location-pin
  pinDot.visible = !usePin && destShow > 0.01; pinShape.visible = usePin && destShow > 0.01; pinDot.material.opacity = destShow;   // the frame-1 card morphs into this dot
  pinDot.scale.setScalar(effW/0.34); pinShape.scale.setScalar(effW/0.5);
  diskPin.userData.a1.scale.setScalar(CFG.pinScale); diskPin.userData.a2.scale.setScalar(CFG.pinScale);   // ring radius (tunable)
  diskPin.userData.a1.material.color.setHex(CFG.destCol); diskPin.userData.a2.material.color.setHex(CFG.destCol);
  pinDot.material.color.setHex(CFG.destPtCol); pinShape.children[0].material.color.setHex(CFG.destPtCol);
  diskPin.userData.a1.rotation.z = t*0.9; diskPin.userData.a2.rotation.z = -t*1.3;
  const c0 = journeyCenter(0, kLen, kFlat, t);              // red start sphere, sized to the path width
  startCap.position.set(c0[0], c0[1]+0.04, c0[2]); startCap.scale.setScalar(effW/0.34);
  startCap.visible = (othF > 0.02) || pathMesh.visible; startCap.material.color.setHex(CFG.srcPtCol);   // source dot appears with "closest prior knowledge" and stays through the path
  updateIntro(hypF, othF, pe, MARK_PT, markH, PEAK_HI, hiH);
  const showLab = kFlat > 0.15;
  setJLabel('lab-mot',1/6,kLen,kFlat,t,showLab);
  setJLabel('lab-you',1/2,kLen,kFlat,t,showLab);
  setJLabel('lab-con',5/6,kLen,kFlat,t,showLab);
  // --- end composition ---
  const mid = journeyCenter(0.5, kLen, kFlat, t), ms = toScreen(mid[0], mid[1], mid[2]);
  const jc0 = journeyCenter(0, kLen, kFlat, t), jc1 = journeyCenter(1, kLen, kFlat, t);
  const e0 = toScreen(jc0[0],jc0[1],jc0[2]), e1 = toScreen(jc1[0],jc1[1],jc1[2]);
  const stripPx = Math.max(80, Math.hypot(e1.x-e0.x, e1.y-e0.y));   // on-screen strip length -> drives text sizes
  const cx = innerWidth/2;
  // "your research journey" written over the strip; grows with the zoom/stretch
  const jtx = document.getElementById('journeytext');
  const jShow = ms.vis ? seg(s, 0.8, 0.9) : 0;
  const vb = document.getElementById('jverb'), eb = document.getElementById('endbottom');
  vb.firstChild.textContent = ['Plan','Review','Enjoy'][Math.floor(t/2.6)%3];   // Iterate, Automate: later (owner, 2026-12-08)
  if (MOB){
    // vertical end-frame: verb + "your research journey" pinned to the top, "with" + card to the bottom, both centred
    const H = innerHeight;
    if (jShow > 0){ jtx.style.fontSize = (stripPx*CFG.journeyScale).toFixed(1)+'px';
      jtx.style.transform = `translate(${cx}px,${mobY(H*0.15).toFixed(0)}px) translate(-50%,0)`; }
    jtx.style.opacity = jShow;
    if (kReveal > 0){
      vb.style.fontSize = (stripPx*CFG.verbScale).toFixed(1)+'px';
      vb.style.transform = `translate(${cx}px,${mobY(H*0.055).toFixed(0)}px) translate(-50%,0)`;
      document.getElementById('jwith').style.fontSize = (stripPx*CFG.withScale).toFixed(1)+'px';
      eb.style.gap = CFG.gapCard+'px';
      eb.style.transform = `translate(${cx}px,${mobY(H*0.965).toFixed(0)}px) translate(-50%,-100%)`;
    }
  } else {
    // "your research journey" written over the strip; grows with the zoom/stretch
    if (jShow > 0){ jtx.style.fontSize = (stripPx*CFG.journeyScale).toFixed(1)+'px';
      jtx.style.transform = `translate(${ms.x}px,${ms.y - CFG.gapJourney}px) translate(-50%,-100%)`; }   // just above the strip, by a tunable gap
    jtx.style.opacity = jShow;
    // reveal: the verb on top (bigger), "with" + Eratost card below
    if (kReveal > 0 && ms.vis){
      vb.style.fontSize = (stripPx*CFG.verbScale).toFixed(1)+'px';
      const vGap = Math.max(CFG.gapVerb, CFG.gapJourney + jtx.offsetHeight + 0.22 * stripPx * CFG.verbScale);
      vb.style.transform = `translate(${cx}px,${ms.y - vGap}px) translate(-50%,-100%)`;
      document.getElementById('jwith').style.fontSize = (stripPx*CFG.withScale).toFixed(1)+'px';
      eb.style.gap = CFG.gapCard+'px';
      eb.style.transform = `translate(${cx}px,${ms.y + CFG.gapWith}px) translate(-50%,0)`;
    }
  }
  vb.style.opacity = kReveal; eb.style.opacity = kReveal; KREV = kReveal;
  vb.style.pointerEvents = kReveal > 0.5 ? 'auto' : 'none';   // the verb button works once it is shown
  const ss = document.getElementById('sunShadow');   // confine the logo's page-shadow to the white card
  if (ss){
    if (kReveal > 0.02){ const r = document.getElementById('jlogo').getBoundingClientRect();
      ss.style.clipPath = CFG.shadowClip && CFG.cardShow
        ? `inset(${r.top}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${r.left}px round 22px)` : 'none';
      ss.style.opacity = (kReveal * (1 - clamp01(STORY_OFF / (0.6*innerHeight)))).toFixed(3); }
    else ss.style.opacity = '0';
  }
  const lb = document.getElementById('leftblock');            // retired: the new intro frames (0 & 1) replace the old left block
  if (lb) lb.classList.remove('in');
}

// overlay frames 0-2: glassy H1/H2 card -> search card (types, then morphs into the destination dot) -> H2 at the top-left
function updateFrames(s, t){
  const f0 = document.getElementById('frame0'), f1 = document.getElementById('frame1'), h2 = document.getElementById('h2banner');
  // frame 0: centred glassy H1/H2 card; holds at the top, then slides up + fades
  const f0out = seg(sAll, 0.055, 0.105);
  f0.style.opacity = 1 - f0out;
  f0.style.transform = `translate(-50%, calc(-50% - ${(f0out*42).toFixed(1)}vh))`;
  // frame 1: search card slides in, types, HOLDS the full question, then morphs into the destination dot
  const f1in = seg(sAll, 0.11, 0.16), f1morph = seg(sAll, 0.27, 0.33);
  const ps = toScreen(PPIN.x, surfaceY(PPIN.x, PPIN.z, t) + 0.05, PPIN.z);
  const cx0 = innerWidth/2, cy0 = innerHeight/2, tgtX = ps.vis ? ps.x : cx0, tgtY = ps.vis ? ps.y : cy0;
  const slideY = (1 - f1in) * innerHeight * 0.6;
  const tx = lerp(0, tgtX - cx0, f1morph), ty = lerp(slideY, tgtY - cy0, f1morph);
  const scl = (0.86 + 0.14*f1in) * (1 - 0.95*f1morph);
  f1.style.opacity = f1in * (1 - seg(sAll, 0.30, 0.33));
  f1.style.transform = `translate(${tx.toFixed(0)}px, ${ty.toFixed(0)}px) translate(-50%,-50%) scale(${scl.toFixed(3)})`;
  document.getElementById('f1text').textContent = F1TEXT.slice(0, Math.round(seg(sAll,0.16,0.21) * F1TEXT.length));
  // H2 at the top-left corner (frames 1 & 2, then frame 3), big H1-style white bold
  let txt = '', op = 0;
  if (sAll < 0.335){                                           // frame 1
    txt = 'Define your hypothesis';
    op = seg(sAll, 0.12, 0.16) * (1 - seg(sAll, 0.28, 0.335));
  } else if (sAll < A_J){                                      // frame 2: appears as the card becomes the dot; drops (rev2) when you scroll on or hover
    txt = isTouch ? 'Tap to detect\nnearest prior work' : 'Hover to detect nearest prior work';
    op = seg(sAll, 0.33, 0.36) * (1 - seg(rev2, 0.0, 0.5));
  } else {                                                     // frame 3: "Do your experiments" appears mid-path (while the path is still growing), not when it is already full
    txt = 'Do your experiments';
    op = seg(s, 0.06, 0.13) * (1 - seg(s, 0.32, 0.42));
  }
  // the density step: colour bar card + its title
  { const fd = document.getElementById('framed'), k = DENS_K;
    const din = (k >= 0 && k <= 1) ? seg(k, 0, 0.25) : 0, dout = (k >= 0 && k <= 1) ? seg(k, 0.75, 1) : 0, dop = din * (1 - dout);
    fd.style.opacity = dop;
    fd.style.transform = `translate(-50%, calc(-50% + ${((1 - din) * 6 - dout * 6).toFixed(2)}vh))`;   // centred, like the intro card
    if (dop > 0 && !fd.dataset.bar && CFG.ramp){ const st = [];
      for (let i = 0; i <= 8; i++){ const c = ramp(i / 8); st.push('rgb(' + c.map(v => Math.round(Math.min(1, v) * 255)).join(',') + ') ' + (i * 12.5) + '%'); }
      document.getElementById('fdbar').style.background = 'linear-gradient(90deg,' + st.join(',') + ')'; fd.dataset.bar = 1; }
    if (dop > 0){ txt = 'Map the knowledge landscape'; op = dop; } }
  // place the banner: frames 1-2 top-left; "Do your experiments" at the bottom-centre
  if (txt){
    h2.style.top = 'auto'; h2.style.bottom = CFG.expBottom + 'vh'; h2.style.left = '50%'; h2.style.right = 'auto';
    h2.style.transform = 'translate(-50%,0)'; h2.style.textAlign = 'center';
  } else if (!MOB){
    h2.style.bottom = 'auto'; h2.style.top = CFG.h2Top + 'vh'; h2.style.left = CFG.h2Left + 'vw'; h2.style.right = 'auto';
    h2.style.transform = 'none'; h2.style.textAlign = 'left';
  } else {
    h2.style.bottom = 'auto'; h2.style.top = ''; h2.style.left = ''; h2.style.right = ''; h2.style.transform = 'none'; h2.style.textAlign = '';
  }
  if (txt && h2.textContent !== txt){ h2.textContent = txt; fitH2(); }
  h2.style.opacity = op;
  HOVER_OP = txt.startsWith('Hover') ? op : 0;
}

// ---- simulation + render ----
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
  const relaxBase = Math.exp(-dt / CFG.relaxTau);

  // smooth the (possibly wheel-stepped) scroll so the whole journey — pin included — moves continuously
  const sNow = scrollP(); sSmooth += (sNow - sSmooth) * Math.min(1, dt*9);
  { const u = sSmooth * (1 + DENS_D);                     // the density step holds the old timeline at DENS_T0 for DENS_D
    DENS_K = u < DENS_T0 ? -1 : (u < DENS_T0 + DENS_D ? (u - DENS_T0) / DENS_D : 2);
    sAll = u < DENS_T0 ? u : (u < DENS_T0 + DENS_D ? DENS_T0 : u - DENS_D); }                                             // whole-page scroll (frames 0-2 intro, then the journey)
  const s = clamp01((sAll - A_J) / (1 - A_J));                // research-journey progress (frame 3 onward)
  destShow = seg(sAll, 0.27, 0.33);                           // frame-1 search card -> destination dot handoff
  if (sAll < 0.33){ hovRev = 0; hovStart = 0; }                // reset the hover-reveal when scrolled back before frame 2
  else if (sAll > 0.35 && sAll < A_J){
    if (hovering && performance.now()-lastMove < 400 && hovStart === 0) hovStart = performance.now();   // first active hover starts the hold timer
    if (hovStart > 0 && performance.now() - hovStart > 900) hovRev = Math.min(1, hovRev + dt*1.2);       // hold the H2 ~0.9s after hover, then reveal (~0.8s)
  }
  rev2 = Math.max((sAll >= A_J) ? 1 : seg(sAll, 0.46, 0.54), hovRev);   // frame-2 reveal: the H2 HOLDS first (a scroll stretch, or ~0.9s after hover), then drops and the other labels appear
  gUnd = 1 - seg(s, 0, 0.1);           // idle ripple waves settle as you scroll
  const relax = s < 0.02 ? relaxBase : 1;   // hovered bumps keep decaying through the intro; they lock only when the path starts forming (frame 3)
  gTerr = CFG.endSurface ? 1 : (1 - seg(s, 0.58, 0.92));   // keep the hills (and their colour) when the end surface stays; otherwise melt flat
  gHideSurf = CFG.endSurface ? 0 : seg(s, 0.8, 0.98);   // optionally fade the flat surface out at the end
  if (s < 0.05){ findNearestPeak(); PPEAK = { x: MARK_PT.x, z: MARK_PT.z }; setAxis(); }   // source tracks the nearest prior-knowledge point live, so the source dot sits on it from the start
  if (s > 0.01 && !anchored) { anchorJourney(); anchored = true; }
  if (s < 0.004) anchored = false;

  if (hovering && s < 0.02) {   // scicoagent.com: taps raise hills on phones too   // phones: only after the Tap title appears          // interactive landscape through the intro frames; pauses once the journey (frame 3) starts
    const sig = CFG.brushRadius*0.5, sig2 = 2*sig*sig;
    const Rinf = 3.3*sig, Rinf2 = Rinf*Rinf, g = CFG.grow*dt;
    const ic = (hitPt.x + CFG.WX/2)/dxCell, jc = (Zn - hitPt.z)/dzCell;
    const i0 = Math.max(0, Math.floor(ic - Rinf/dxCell)), i1 = Math.min(NX-1, Math.ceil(ic + Rinf/dxCell));
    const j0 = Math.max(0, Math.floor(jc - Rinf/dzCell)), j1 = Math.min(NZ-1, Math.ceil(jc + Rinf/dzCell));
    for (let j = j0; j <= j1; j++) { const dz = gzRow[j]-hitPt.z, base = j*NX;
      for (let i = i0; i <= i1; i++) {
        const dx = gxCol[i]-hitPt.x, d2 = dx*dx + dz*dz;
        if (d2 > Rinf2) continue;
        const dpp = Math.hypot(gxCol[i]-PPIN.x, gzRow[j]-PPIN.z);        // smooth clearing: fade hills to flat near the pin
        const cm = dpp >= Rclear ? 1 : (dpp/Rclear)*(dpp/Rclear)*(3-2*(dpp/Rclear));
        const k = base+i, target = CFG.cap*cm*Math.exp(-d2/sig2);
        if (field[k] < target) field[k] += (target - field[k]) * Math.min(1, g);
      }
    }
  }

  // heights: idle undulation is separable (sin over x + cos over z), so only NX+NZ trig calls
  const A = CFG.undAmp, S = CFG.undSpeed, hs = CFG.heightScale, half = A*0.5*gUnd;
  for (let i = 0; i < NX; i++) sinX[i] = Math.sin(gxCol[i]*0.5 + t*S);
  for (let j = 0; j < NZ; j++) cosZ[j] = Math.cos(gzRow[j]*0.6 - t*S*0.9);
  for (let j = 0; j < NZ; j++) { const cz = cosZ[j], base = j*NX;
    for (let i = 0; i < NX; i++) { const k = base+i; field[k] *= relax; positions[k*3+1] = (baseArr[k]+field[k])*gTerr*hs + half*(sinX[i]+cz); }
  }

  // colour + contour fade (fast path for flat cells)
  const af = CFG.alphaFloor, ae = CFG.alphaExp, am = CFG.alphaMult, cap = CFG.cap, amb = CFG.ambient;
  gDim = CFG.endDim * seg(s, 0.8, 1.0);   // dim (not black) the kept contour + sampled points at the last frame
  const hide = (1 - gHideSurf) * (1 - gDim), afh = af * hide;
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const k = j*NX+i, f = (baseArr[k] + field[k]) * gTerr;
    if (f < 1e-3) {                               // flat: faint grid over the background
      colors[k*3]   = BG[0] + (R0[0]-BG[0])*afh; colors[k*3+1] = BG[1] + (R0[1]-BG[1])*afh; colors[k*3+2] = BG[2] + (R0[2]-BG[2])*afh;
      lineColors[k*3]   = BG[0] + (INK[0]-BG[0])*afh; lineColors[k*3+1] = BG[1] + (INK[1]-BG[1])*afh; lineColors[k*3+2] = BG[2] + (INK[2]-BG[2])*afh;
      continue;
    }
    const h = positions[k*3+1];
    const hl = positions[(j*NX+Math.max(0,i-1))*3+1], hr = positions[(j*NX+Math.min(NX-1,i+1))*3+1];
    const hd = positions[(Math.max(0,j-1)*NX+i)*3+1], hu = positions[(Math.min(NZ-1,j+1)*NX+i)*3+1];
    let nx = -(hr-hl)/(2*dxCell), nz = -(hu-hd)/(2*dzCell), ny = 1;
    const inv = 1/Math.hypot(nx,ny,nz); nx*=inv; ny*=inv; nz*=inv;
    const sh = Math.min(1.12, amb + (1-amb)*Math.max(0, nx*L[0]+ny*L[1]+nz*L[2]));
    const c = ramp(h/hs), d = Math.min(1, f/cap);
    const a = Math.min(1, af + (1-af)*Math.min(1, Math.pow(d, ae)*am)) * hide;
    colors[k*3]   = BG[0] + (Math.min(1,c[0]*sh)-BG[0])*a; colors[k*3+1] = BG[1] + (Math.min(1,c[1]*sh)-BG[1])*a; colors[k*3+2] = BG[2] + (Math.min(1,c[2]*sh)-BG[2])*a;
    lineColors[k*3]   = BG[0] + (INK[0]-BG[0])*a; lineColors[k*3+1] = BG[1] + (INK[1]-BG[1])*a; lineColors[k*3+2] = BG[2] + (INK[2]-BG[2])*a;
  }
  posAttr.needsUpdate = colAttr.needsUpdate = lineColAttr.needsUpdate = true;

  // contextual teaching label that follows the cursor

  updateStoryOffset();
  updateJourney(s, t);
  updateFrames(s, t);
  balanceEnd();
  const hk = seg(sAll, 0.33, 0.36) * (1 - seg(s, 0.012, 0.02));   // from the Hover title until the landscape stops reacting (s >= 0.02)
  if (hovering && hk > 0.05 && !isTouch){ tagEl.textContent = 'hover'; tagEl.style.left = mx + 'px'; tagEl.style.top = my + 'px'; tagEl.style.opacity = (0.92*hk).toFixed(2); }
  else if (tagEl.style.opacity !== '0') tagEl.style.opacity = '0';
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
// render the real (animated) Eratost logo for the end-frame sign-off; it self-animates via its own clock
(function(){ const m = document.getElementById('heroMark');
  if (m && window.EratostLoader) m.innerHTML = EratostLoader.svg('', { gradient: true });
  const lm = document.getElementById('leftmark');
  if (lm && window.EratostLoader) lm.innerHTML = EratostLoader.mark();   // non-animated (still) logo
})();
applyLabels(); applyLeft(); applyCard(); applyCardSize(); applyShadow(); applySections(); applyLogo(); applyQuote(); applyDivider(); applyXray(); applyFrames(); applyH2Pos(); applyNav(); applyOverlay(); armLeft();
document.getElementById('jverb').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } });
frame();

addEventListener('resize', () => {
  camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  computeViewK(); applyFog(); applyCardSize(); fitH2();
});

