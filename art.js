/* Market's drawings, all made in code as SVG: the dollar bills, the wallet, the produce, the price cards, the
   stall, the counter, the shopkeeper and the basket. The wood colors and the awning follow K Math's shop.
   Every produce drawing sits in a 200 by 200 box with its base near y = 186. Containers hold many pieces on
   purpose, so the number of tomatoes never looks like the price. */
const MarketArt = (() => {
  const ROUND = "ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', system-ui, sans-serif";
  const n = v => Math.round(v * 100) / 100;

  const SACK = 'M88 46 C70 56 30 84 24 130 C20 166 36 185 60 186 H140 C164 185 180 166 176 130 C170 84 130 56 112 46 Z'; // the bag of oranges
  const defs = `
  <svg class="market-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">
    <defs>
      <linearGradient id="mk-maple-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9cfa6"/><stop offset="1" stop-color="#d7b385"/></linearGradient>
      <linearGradient id="mk-maple-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99a6a"/><stop offset="1" stop-color="#a8774c"/></linearGradient>
      <linearGradient id="mk-walnut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5e40"/><stop offset="1" stop-color="#55362a"/></linearGradient>
      <linearGradient id="mk-inside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b2f20"/><stop offset="1" stop-color="#6b4630"/></linearGradient>
      <linearGradient id="mk-pint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcb986"/><stop offset="1" stop-color="#b98d58"/></linearGradient>
      <linearGradient id="mk-banana" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#fbe27a"/><stop offset="0.6" stop-color="#f0c944"/><stop offset="1" stop-color="#d3a02c"/></linearGradient>
      <linearGradient id="mk-carrot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f5a552"/><stop offset="0.5" stop-color="#e8862e"/><stop offset="1" stop-color="#c2661c"/></linearGradient>
      <radialGradient id="mk-tomato" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#f08a68"/><stop offset="0.45" stop-color="#d8482f"/><stop offset="1" stop-color="#9f2a1c"/></radialGradient>
      <radialGradient id="mk-berry" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stop-color="#f27a70"/><stop offset="0.5" stop-color="#d63a3c"/><stop offset="1" stop-color="#981f2b"/></radialGradient>
      <radialGradient id="mk-grape" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stop-color="#b295cc"/><stop offset="0.5" stop-color="#77528f"/><stop offset="1" stop-color="#452c5c"/></radialGradient>
      <radialGradient id="mk-orange" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stop-color="#ffc56b"/><stop offset="0.5" stop-color="#f3962b"/><stop offset="1" stop-color="#c06a14"/></radialGradient>
      <radialGradient id="mk-melon" cx="0.38" cy="0.26" r="0.9"><stop offset="0" stop-color="#8fbf62"/><stop offset="0.55" stop-color="#5f9440"/><stop offset="1" stop-color="#35602a"/></radialGradient>
      <radialGradient id="mk-cherry" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stop-color="#dd5a62"/><stop offset="0.45" stop-color="#a81e34"/><stop offset="1" stop-color="#650f22"/></radialGradient>
      <radialGradient id="mk-peach" cx="0.68" cy="0.34" r="0.95"><stop offset="0" stop-color="#fbd08a"/><stop offset="0.5" stop-color="#f3a266"/><stop offset="1" stop-color="#d5604f"/></radialGradient>
      <radialGradient id="mk-blue" cx="0.34" cy="0.28" r="0.9"><stop offset="0" stop-color="#9db4d8"/><stop offset="0.5" stop-color="#4f6aa3"/><stop offset="1" stop-color="#2a3a68"/></radialGradient>
      <linearGradient id="mk-leather" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a4523c"/><stop offset="1" stop-color="#7c3a2c"/></linearGradient>
      <linearGradient id="mk-pocket" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8634a"/><stop offset="1" stop-color="#8d4433"/></linearGradient>
      <linearGradient id="mk-fold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d1710" stop-opacity="0"/><stop offset="0.5" stop-color="#3d1710" stop-opacity="0.6"/><stop offset="1" stop-color="#3d1710" stop-opacity="0"/></linearGradient>
      <linearGradient id="mk-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3ae7f"/><stop offset="1" stop-color="#ecd3ac"/></linearGradient>
      <clipPath id="mk-sack"><path d="${SACK}"/></clipPath>
      <radialGradient id="mk-shadow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#4a3422" stop-opacity="0.38"/><stop offset="1" stop-color="#4a3422" stop-opacity="0"/></radialGradient>
      <filter id="mk-grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves="2" seed="7" result="noise"/>
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.27  0 0 0 0 0.15  0.5 0 0 0 -0.24" result="lines"/>
        <feComposite in="lines" in2="SourceGraphic" operator="in" result="grain"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge>
      </filter>
    </defs>
  </svg>`;

  function install() {
    if (!document.querySelector('.market-defs')) document.body.insertAdjacentHTML('afterbegin', defs);
  }

  const wrap = (box, inner, extra = '') => `<svg viewBox="${box}" aria-hidden="true" focusable="false" ${extra}>${inner}</svg>`;
  const shadow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#mk-shadow)"/>`;
  const text = (x, y, size, value, fill, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" fill="${fill}" text-anchor="${anchor}" font-family="${ROUND}">${value}</text>`;

  // --- Bills, 236 by 100, the shape of a real one ---
  // One large number to read, and two small ones in the corners as on real money. All three are the
  // gray-green of real bills, with a hint of purple in the five and of gold in the ten. Each has its own
  // tint and its own plain portrait, so she can tell them apart before she reads them.
  const BILLS = {
    1: { paper: '#dde4d2', edge: '#8a9c7e', ink: '#4a5f46', soft: '#a9b99c' },
    5: { paper: '#dfe0da', edge: '#8a8994', ink: '#544d66', soft: '#b1aeb9' },
    10: { paper: '#e7e2cd', edge: '#9f946c', ink: '#6d552c', soft: '#c4b78f' },
  };
  const PORTRAITS = {
    // Hair tied back
    1: `<path d="M34 90 Q36 74 48 71 L48 64 Q38 58 38 44 Q38 27 54 27 Q69 27 69 43 L72 51 L68 53 Q68 65 59 66 L59 71 Q71 74 74 90 Z"/>
        <path d="M40 36 Q28 40 31 52 Q33 60 28 66 Q42 66 43 54 Z"/>`,
    // Beard
    5: `<path d="M32 90 Q35 74 48 71 L47 62 Q38 56 38 42 Q38 24 55 25 Q70 26 69 42 L73 51 L69 53 L70 62 Q68 74 58 74 L59 76 Q72 78 75 90 Z"/>`,
    // Full, swept hair
    10: `<path d="M34 90 Q36 74 48 71 L48 64 Q36 60 35 44 Q34 24 54 22 Q72 21 70 36 L69 43 L73 51 L69 53 Q69 65 60 66 L59 71 Q71 74 74 90 Z"/>`,
  };
  function bill(value) {
    const c = BILLS[value];
    const wave = (y, k) => `<path d="M14 ${y} ${Array.from({ length: 6 }, (_, i) => `q8 ${i % 2 ? k : -k} 16 0`).join(' ')}" />`;
    return wrap('0 0 236 100', `
      <rect x="1" y="1" width="234" height="98" rx="5" fill="${c.paper}" stroke="${c.edge}" stroke-width="2"/>
      <g fill="none" stroke="${c.soft}" stroke-opacity="0.55" stroke-width="1.1">${[22, 36, 50, 64, 78].map((y, i) => wave(y, i % 2 ? 7 : -7)).join('')}</g>
      <rect x="8" y="8" width="220" height="84" rx="3" fill="none" stroke="${c.edge}" stroke-width="1.6"/>
      <clipPath id="mk-oval-${value}"><ellipse cx="54" cy="50" rx="29" ry="37"/></clipPath>
      <g transform="translate(36 0)">
        <ellipse cx="54" cy="50" rx="32" ry="40" fill="${c.paper}" stroke="${c.edge}" stroke-width="2"/>
        <ellipse cx="54" cy="50" rx="29" ry="37" fill="${c.soft}" fill-opacity="0.6"/>
        <g clip-path="url(#mk-oval-${value})" fill="${c.ink}" fill-opacity="0.72">${PORTRAITS[value]}</g>
      </g>
      <rect x="132" y="14" width="88" height="72" rx="10" fill="${c.paper}"/>
      ${text(176, 76, value === 10 ? 70 : 74, value, c.ink)}
      ${text(value === 10 ? 26 : 23, 30, 18, value, c.ink)}
      ${text(value === 10 ? 26 : 23, 86, 18, value, c.ink)}`);
  }

  // Her wallet, lying open and 190 tall, with two pockets or three. The back and the front are separate, so the
  // bills stand between them and slide up out of the pocket. In each pocket, the front bill starts at `x` from
  // the pocket's left side and `y` from the wallet's top. Three pockets sit closer together, for bills 124 wide
  // in place of 128.
  const WALLETS = {
    2: { pocket: 170, w: 340, h: 190, x: [21, 21], y: 48 },
    3: { pocket: 142, w: 426, h: 190, x: [13, 9, 5], y: 49.4 },
  };
  const stitch = d => `<path d="${d}" fill="none" stroke="#f0d2a8" stroke-width="2" stroke-dasharray="7 5" stroke-linecap="round"/>`;
  function walletBack(pockets) {
    const { w } = WALLETS[pockets];
    return wrap(`0 0 ${w} 190`, `${shadow(w / 2, 184, w / 2 + 4, 13)}
      <rect x="1" y="4" width="${w - 2}" height="182" rx="24" fill="url(#mk-leather)" stroke="#5a2519" stroke-width="2.5"/>
      <rect x="11" y="24" width="${w - 22}" height="104" rx="10" fill="#4c1f16"/>
      ${stitch(`M22 14 H${w - 22}`)}`);
  }
  // The bills in one pocket, 128 by 72: the front bill, with the tops of the ones behind it showing above.
  function pocketStack(value) {
    const c = BILLS[value];
    const tops = Array.from({ length: 6 }, (_, i) => `<rect x="${[2, -1, 1.5, -2, 1, 0][i]}" y="${i * 3}" width="127" height="54" rx="3" fill="${c.paper}" stroke="${c.edge}" stroke-width="1.2"/>`).join('');
    return wrap('0 0 128 72', `${tops}<svg x="0" y="18" width="128" height="54.2" viewBox="0 0 236 100">${bill(value).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`);
  }
  function walletFront(pockets) {
    const { w, pocket } = WALLETS[pockets];
    const one = i => {
      const x = i * pocket, l = x + (i ? 5 : 8), r = x + pocket - (i === pockets - 1 ? 8 : 5);
      const left = i ? 6 : 18, right = i === pockets - 1 ? 18 : 6, mid = (l + r) / 2;
      return `<path d="M${l} 100 Q${l} 94 ${l + 6} 94 H${mid - 34} Q${mid - 24} 94 ${mid - 18} 102 Q${mid} 118 ${mid + 18} 102 Q${mid + 24} 94 ${mid + 34} 94 H${r - 6} Q${r} 94 ${r} 100 V${180 - right} Q${r} 180 ${r - right} 180 H${l + left} Q${l} 180 ${l} ${180 - left} Z" fill="url(#mk-pocket)" stroke="#5a2519" stroke-width="2"/>
        <path d="M${l + 8} 138 H${r - 8}" stroke="#5a2519" stroke-opacity="0.75" stroke-width="3" stroke-linecap="round"/><path d="M${l + 8} 141 H${r - 8}" stroke="#e0a184" stroke-opacity="0.5" stroke-width="1.5" stroke-linecap="round"/>
        ${stitch(`M${l + 9} 104 V${174 - left} Q${l + 9} 172 ${l + 6 + left * 0.8} 172 H${r - 6 - right * 0.8} Q${r - 9} 172 ${r - 9} ${174 - right} V104`)}`;
    };
    const folds = Array.from({ length: pockets - 1 }, (_, i) => {
      const x = (i + 1) * pocket;
      return `<rect x="${x - 11}" y="5" width="22" height="180" fill="url(#mk-fold)"/>`;
    }).join('');
    return wrap(`0 0 ${w} 190`, Array.from({ length: pockets }, (_, i) => one(i)).join('') + folds);
  }

  // The long wooden counter that everything sits on, seen from above, with its front edge along the bottom.
  // It is drawn to the size of the space it fills, so the boards never stretch.
  function counterTop(w, h) {
    const lip = 14, board = (h - lip) / 4;
    const seams = [1, 2, 3].map(i => `<path d="M0 ${n(i * board)} H${w}" stroke="#a67b4c" stroke-opacity="0.45" stroke-width="2"/><path d="M0 ${n(i * board + 2)} H${w}" stroke="#fff3da" stroke-opacity="0.5" stroke-width="1.5"/>`).join('');
    return wrap(`0 0 ${w} ${h}`, `<g filter="url(#mk-grain)"><rect width="${w}" height="${h - lip}" fill="url(#mk-top)"/></g>${seams}
      <rect width="${w}" height="16" fill="#5a4330" fill-opacity="0.16"/>
      <g filter="url(#mk-grain)"><rect y="${h - lip}" width="${w}" height="${lip}" fill="url(#mk-maple-front)"/></g>
      <path d="M0 ${h - lip} H${w}" stroke="#fff3da" stroke-width="2.5"/>`);
  }

  // The shopkeeper, 300 wide. The body stands behind the counter. The arms are a separate drawing that reaches
  // over the counter to hold the tray, whose top edge is at y = 306 and which is 310 wide.
  function shopkeeper() {
    return wrap('0 0 300 340', `
      <path d="M50 340 V196 Q50 150 104 142 L196 142 Q250 150 250 196 V340 Z" fill="#f3e6cc" stroke="#b79a6c" stroke-width="2"/>
      <path d="M96 340 V214 Q96 204 106 204 H194 Q204 204 204 214 V340 Z" fill="#6f8a5c" stroke="#4d6040" stroke-width="2"/>
      <path d="M108 206 Q104 170 112 143 M192 206 Q196 170 188 143" fill="none" stroke="#6f8a5c" stroke-width="13"/>
      <path d="M124 262 H176 V288 Q176 300 164 300 H136 Q124 300 124 288 Z" fill="#7f9a68" stroke="#4d6040" stroke-width="2"/>
      <path d="M130 118 V142 Q150 162 170 142 V118 Z" fill="#a9714a"/><g class="head">
      <path d="M98 66 Q92 108 108 116 L192 116 Q208 108 202 66 Z" fill="#4a3022"/>
      <circle cx="101" cy="84" r="9" fill="#b57c53"/><circle cx="199" cy="84" r="9" fill="#b57c53"/>
      <path d="M102 62 Q102 132 150 134 Q198 132 198 62 Z" fill="#c48a60"/>
      <ellipse cx="117" cy="101" rx="9" ry="6" fill="#d9775a" fill-opacity="0.45"/><ellipse cx="183" cy="101" rx="9" ry="6" fill="#d9775a" fill-opacity="0.45"/>
      <ellipse cx="131" cy="84" rx="4.6" ry="6" fill="#33211b"/><ellipse cx="169" cy="84" rx="4.6" ry="6" fill="#33211b"/>
      <path d="M122 73 Q131 67 139 72 M161 72 Q169 67 178 73" fill="none" stroke="#4a3022" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M150 88 Q155 97 148 98" fill="none" stroke="#8c5836" stroke-width="3" stroke-linecap="round"/>
      <path d="M132 108 Q150 124 168 108" fill="none" stroke="#7a3b2c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="150" cy="58" rx="92" ry="15" fill="#d9b36c" stroke="#a37a38" stroke-width="2"/>
      <path d="M104 56 Q104 8 150 8 Q196 8 196 56 Q150 68 104 56 Z" fill="#e8c884" stroke="#a37a38" stroke-width="2"/>
      <path d="M104 44 Q150 58 196 44 V55 Q150 69 104 55 Z" fill="#a4523c"/></g>`);
  }
  function shopkeeperArms() {
    const arm = `<path d="M22 284 Q16 312 12 334" fill="none" stroke="#c48a60" stroke-width="25" stroke-linecap="round"/>
      <path d="M74 180 Q28 222 26 268" fill="none" stroke="#b79a6c" stroke-width="47" stroke-linecap="round"/><path d="M74 180 Q28 222 26 268" fill="none" stroke="#f3e6cc" stroke-width="43" stroke-linecap="round"/><circle cx="77" cy="183" r="23.5" fill="#f3e6cc"/>
      <path d="M2 279 L46 285 L44 298 L0 291 Z" fill="#e6d4b2" stroke="#b79a6c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M1 330 Q-2 352 6 362 Q14 366 18 358 L26 340 Q30 330 22 324 Z" fill="#c48a60" stroke="#8c5836" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M16 332 Q26 336 30 346" fill="none" stroke="#8c5836" stroke-width="2" stroke-linecap="round"/>`;
    return wrap('0 0 300 340', `${arm}<g transform="translate(300 0) scale(-1 1)">${arm}</g>`);
  }
  // The shopkeeper's tray, 310 by 222: two columns of five bills, each overlapping the one above it.
  const TRAY = { w: 310, h: 222, columns: [24, 158], top: 14, step: 34 };
  function tray() {
    return wrap('0 0 310 222', `${shadow(155, 214, 160, 14)}
      <g filter="url(#mk-grain)"><rect x="1" y="1" width="308" height="218" rx="16" fill="url(#mk-walnut)" stroke="#3a2417" stroke-width="2"/></g>
      <rect x="9" y="9" width="292" height="202" rx="10" fill="#809a6b"/><path d="M14 12 H296" stroke="#2f3a26" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>`);
  }

  // The five places a $5 bill takes up, 128 by 190, the size of a whole column of ones.
  function places() {
    return wrap('0 0 128 190', Array.from({ length: 5 }, (_, i) => `<rect x="1" y="${n(1 + i * 38.1)}" width="126" height="35.6" rx="4" fill="#eef3e4" fill-opacity="0.2" stroke="#eef3e4" stroke-opacity="0.7" stroke-width="2"/>`).join(''));
  }

  // --- Produce, 200 by 200 ---
  const leaf = (x, y, len, wide, angle, fill = '#6f9a4a') =>
    `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)})"><path d="M0 0 Q${n(-wide)} ${n(-len * 0.5)} 0 ${-len} Q${n(wide)} ${n(-len * 0.5)} 0 0 Z" fill="${fill}" stroke="#4d7032" stroke-width="1.5"/>
      <path d="M0 -2 L0 ${n(-len * 0.8)}" stroke="#4d7032" stroke-opacity="0.6" stroke-width="1.2"/></g>`;

  function banana() {
    return wrap('0 0 200 200', `${shadow(104, 178, 78, 12)}
      <path d="M40 44 C34 96 66 164 140 172 C158 174 172 168 176 158 C178 152 172 148 166 148 C118 146 84 108 66 46 Z" fill="url(#mk-banana)" stroke="#a87b1f" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M52 48 C54 98 88 150 160 160" fill="none" stroke="#b98a25" stroke-opacity="0.65" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 62 C74 104 100 136 136 146" fill="none" stroke="#fff4bd" stroke-opacity="0.75" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 46 Q42 34 38 22 L52 18 Q56 34 66 47 Q52 54 40 46 Z" fill="#c9a23a" stroke="#8a6a22" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M38 22 L52 18 L53 24 L39 28 Z" fill="#6b4f24"/>
      <path d="M168 148 Q178 150 177 157 Q174 164 167 166 Q170 156 168 148 Z" fill="#5a4320"/>`);
  }

  function carrots() {
    const one = (x, angle, len) => `<g transform="translate(${x} 78) rotate(${angle})">
      <path d="M-15 4 Q-16 -8 0 -9 Q16 -8 15 4 Q12 ${len * 0.6} 1 ${len} Q-1 ${len + 1} -2 ${len - 1} Q-12 ${len * 0.6} -15 4 Z" fill="url(#mk-carrot)" stroke="#a9541a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-13 20 Q-6 24 -1 22 M13 34 Q6 38 3 36 M-10 48 Q-5 51 0 49 M8 64 Q4 66 2 65" stroke="#a9541a" stroke-opacity="0.65" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
    const frond = (x, angle, len) => {
      const leaves = Array.from({ length: 6 }, (_, i) => {
        const y = -len * (0.32 + i * 0.125), w = 13 - i * 1.4;
        return `<path d="M0 ${n(y)} q${n(-w)} -3 ${n(-w - 2)} -12 M0 ${n(y)} q${n(w)} -3 ${n(w + 2)} -12"/>`;
      }).join('');
      return `<g transform="translate(${x} 74) rotate(${angle})" fill="none" stroke-linecap="round"><path d="M0 0 L0 ${-len}" stroke="#5c8a3c" stroke-width="4"/><g stroke="#74a24c" stroke-width="5">${leaves}</g></g>`;
    };
    return wrap('0 0 200 200', `${shadow(100, 184, 62, 10)}
      ${frond(82, -34, 58)}${frond(118, 34, 58)}${frond(91, -13, 68)}${frond(109, 13, 68)}${frond(100, 0, 62)}
      ${one(70, 15, 98)}${one(130, -15, 98)}${one(86, 5, 106)}${one(114, -5, 106)}
      <path d="M62 74 Q100 88 138 74 L138 84 Q100 98 62 84 Z" fill="#d9c39a" stroke="#a58a5a" stroke-width="2" stroke-linejoin="round"/>`);
  }

  // A shallow wood-strip market basket. The fruit is drawn first and the front of the basket covers its base.
  function pint(back, fruit) {
    return `${shadow(100, 184, 82, 11)}
      <path d="M22 108 L178 108 L170 124 L30 124 Z" fill="${back}"/>
      ${fruit}
      <path d="M20 116 L180 116 L166 182 Q165 186 160 186 L40 186 Q35 186 34 182 Z" fill="url(#mk-pint)" stroke="#94683a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M25 138 L175 138 M30 160 L170 160" stroke="#94683a" stroke-opacity="0.5" stroke-width="2"/>
      <path d="M62 117 L68 185 M100 117 L100 185 M138 117 L132 185" stroke="#94683a" stroke-opacity="0.35" stroke-width="2"/>
      <rect x="15" y="110" width="170" height="14" rx="4" fill="#e6c998" stroke="#94683a" stroke-width="2.5"/>`;
  }

  function tomatoes() {
    const one = ([x, y, r, tilt]) => `<g transform="translate(${x} ${y}) rotate(${tilt})">
      <path d="M0 ${-r * 0.82} C${r * 0.7} ${-r * 1.12} ${r * 1.12} ${-r * 0.5} ${r * 1.06} ${r * 0.08} C${r} ${r * 0.72} ${r * 0.5} ${r * 0.94} 0 ${r * 0.94} C${-r * 0.5} ${r * 0.94} ${-r} ${r * 0.72} ${-r * 1.06} ${r * 0.08} C${-r * 1.12} ${-r * 0.5} ${-r * 0.7} ${-r * 1.12} 0 ${-r * 0.82} Z" fill="url(#mk-tomato)" stroke="#8a2417" stroke-width="2"/>
      <ellipse cx="${-r * 0.48}" cy="${-r * 0.3}" rx="${r * 0.16}" ry="${r * 0.28}" fill="#fff" fill-opacity="0.38" transform="rotate(28 ${-r * 0.48} ${-r * 0.3})"/>
      ${[-72, -36, 0, 36, 72].map(a => `<path transform="translate(0 ${-r * 0.78}) rotate(${a + 180})" d="M-3.4 0 Q-2 ${-r * 0.42} 0 ${-r * 0.56} Q2 ${-r * 0.42} 3.4 0 Z" fill="#5f8d3e" stroke="#44692a" stroke-width="1"/>`).join('')}
      <path d="M0 ${-r * 0.76} L2 ${-r * 1.12}" stroke="#44692a" stroke-width="4" stroke-linecap="round"/></g>`;
    return wrap('0 0 200 200', pint('#7d5732',
      [[66, 66, 24, -12], [106, 52, 25, 6], [142, 72, 23, 14], [40, 100, 24, -8], [84, 98, 26, 4], [128, 102, 25, -4], [164, 104, 21, 12]].map(one).join('')));
  }

  function strawberries() {
    const one = ([x, y, r, tilt]) => {
      const seeds = [[-0.4, -0.2], [0, -0.32], [0.4, -0.2], [-0.22, 0.12], [0.22, 0.12], [0, 0.46], [-0.55, 0.12], [0.55, 0.12]];
      return `<g transform="translate(${x} ${y}) rotate(${tilt})">
      <path d="M0 ${-r * 0.8} C${r * 0.8} ${-r * 1.05} ${r * 1.18} ${-r * 0.3} ${r * 0.8} ${r * 0.3} Q${r * 0.4} ${r * 1.08} 0 ${r * 1.16} Q${-r * 0.4} ${r * 1.08} ${-r * 0.8} ${r * 0.3} C${-r * 1.18} ${-r * 0.3} ${-r * 0.8} ${-r * 1.05} 0 ${-r * 0.8} Z" fill="url(#mk-berry)" stroke="#8a1e28" stroke-width="1.8"/>
      ${seeds.map(([a, b]) => `<ellipse cx="${n(a * r)}" cy="${n(b * r)}" rx="1.3" ry="2.1" fill="#f7dc8e"/>`).join('')}
      ${[-80, -40, 0, 40, 80].map(a => `<path transform="translate(0 ${-r * 0.8}) rotate(${a + 180})" d="M-4.5 0 Q-4 ${-r * 0.36} 0 ${-r * 0.58} Q4 ${-r * 0.36} 4.5 0 Z" fill="#6f9f45" stroke="#4a7230" stroke-width="1"/>`).join('')}
      <path d="M0 ${-r * 0.8} L1 ${-r * 1.18}" stroke="#4a7230" stroke-width="3" stroke-linecap="round"/></g>`;
    };
    return wrap('0 0 200 200', pint('#7d5732',
      [[72, 58, 19, 16], [108, 48, 20, -10], [142, 62, 19, -20], [44, 84, 19, 24], [90, 84, 20, -6], [126, 88, 20, 12], [162, 90, 18, -18], [62, 106, 19, -12], [108, 112, 19, 8], [146, 112, 18, 4]].map(one).join('')));
  }

  function grapes() {
    const rows = [[60, 5], [82, 6], [103, 5], [124, 4], [144, 3], [163, 2]];
    const balls = rows.flatMap(([y, k], row) => Array.from({ length: k }, (_, i) => [100 + (i - (k - 1) / 2) * 25 + (row % 2 ? 1.5 : -1.5), y + (i % 2 ? 3 : 0)]));
    return wrap('0 0 200 200', `${shadow(100, 182, 56, 10)}
      <path d="M100 58 Q98 36 108 18" fill="none" stroke="#7a5c34" stroke-width="7" stroke-linecap="round"/>
      <path d="M92 19 Q108 12 124 18" fill="none" stroke="#7a5c34" stroke-width="7" stroke-linecap="round"/>
      ${balls.map(([x, y]) => `<circle cx="${n(x)}" cy="${y}" r="14.5" fill="url(#mk-grape)" stroke="#3d2752" stroke-width="1.6"/><ellipse cx="${n(x - 4.5)}" cy="${y - 5.5}" rx="3" ry="4.4" fill="#fff" fill-opacity="0.38" transform="rotate(35 ${n(x - 4.5)} ${y - 5.5})"/>`).join('')}
      <path d="M98 50 Q80 56 72 46 Q58 50 54 38 Q40 36 46 24 Q42 12 56 14 Q64 4 74 14 Q88 12 88 26 Q98 34 98 50 Z" fill="#7fa552" stroke="#50752f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M97 48 Q78 34 58 22 M80 36 L82 20 M74 32 L58 38" fill="none" stroke="#50752f" stroke-opacity="0.65" stroke-width="2" stroke-linecap="round"/>`);
  }

  function oranges() {
    const one = ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#mk-orange)" stroke="#a85a10" stroke-width="1.8"/>
      <ellipse cx="${n(x - r * 0.38)}" cy="${n(y - r * 0.42)}" rx="${n(r * 0.2)}" ry="${n(r * 0.14)}" fill="#fff" fill-opacity="0.45" transform="rotate(-35 ${n(x - r * 0.38)} ${n(y - r * 0.42)})"/>
      <circle cx="${n(x + r * 0.2)}" cy="${n(y - r * 0.3)}" r="2.2" fill="#6f7d35"/>`;
    const lines = Array.from({ length: 17 }, (_, i) => `M${-80 + i * 20} 40 l150 150 M${280 - i * 20} 40 l-150 150`).join(' ');
    return wrap('0 0 200 200', `${shadow(100, 184, 82, 11)}
      <path d="${SACK}" fill="#8b4a1b" fill-opacity="0.35"/>
      ${[[100, 76, 23], [68, 98, 24], [132, 98, 24], [48, 132, 24], [100, 112, 25], [152, 132, 24], [60, 160, 24], [100, 156, 25], [140, 160, 24]].map(one).join('')}
      <path clip-path="url(#mk-sack)" d="${lines}" fill="none" stroke="#c8401f" stroke-opacity="0.75" stroke-width="2.2"/>
      <path d="${SACK}" fill="none" stroke="#b2391c" stroke-width="3"/>
      <path d="M88 46 Q76 26 70 14 Q86 22 100 14 Q114 22 130 14 Q124 26 112 46 Z" fill="#d9573a" stroke="#a5341a" stroke-width="2" stroke-linejoin="round"/>
      <rect x="84" y="40" width="32" height="11" rx="5" fill="#f3e3c5" stroke="#a58a5a" stroke-width="2"/>`);
  }

  function watermelon() {
    const stripe = (x, k) => `<path d="M${100 + x * 0.25} 45 Q${100 + x * 1.35} ${76} ${100 + x * 1.25} 110 Q${100 + x * 1.35} 150 ${100 + x * 0.25} 177" fill="none" stroke="#2c5524" stroke-width="${k}" stroke-linecap="round" stroke-dasharray="15 2"/>`;
    return wrap('0 0 200 200', `${shadow(100, 183, 86, 12)}
      <ellipse cx="100" cy="111" rx="86" ry="72" fill="url(#mk-melon)" stroke="#264a1f" stroke-width="2.5"/>
      ${[[-58, 9], [-31, 10], [0, 10], [31, 10], [58, 9]].map(([x, k]) => stripe(x, k)).join('')}
      <path d="M100 42 Q98 28 110 22" fill="none" stroke="#6d7f3a" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="62" cy="74" rx="20" ry="9" fill="#fff" fill-opacity="0.28" transform="rotate(-34 62 74)"/>
      <path d="M104 186 L194 186 Q176 112 149 106 Q122 112 104 186 Z" fill="#3f7331" stroke="#264a1f" stroke-width="2" stroke-linejoin="round" transform="rotate(180 149 146)"/>
      <path d="M109 113 L189 113 Q172 172 149 179 Q126 172 109 113 Z" fill="#eef0c8"/>
      <path d="M114 113 L184 113 Q168 163 149 170 Q130 163 114 113 Z" fill="#e4574f"/>
      ${[[130, 124], [149, 122], [168, 124], [139, 140], [159, 140], [149, 156]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.5" ry="4" fill="#33211b"/>`).join('')}`);
  }

  function cherries() {
    const one = ([x, y, lean]) => `<path d="M${x} ${y - 10} Q${x + lean * 0.3} ${y - 32} ${x + lean} ${y - 46}" fill="none" stroke="#68843a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${x}" cy="${y}" r="15.5" fill="url(#mk-cherry)" stroke="#560c1c" stroke-width="1.6"/>
      <path d="M${x - 5} ${y - 11} Q${x} ${y - 7} ${x + 5} ${y - 11}" fill="none" stroke="#560c1c" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="${x - 5.5}" cy="${y - 3}" rx="2.6" ry="4.4" fill="#fff" fill-opacity="0.5" transform="rotate(30 ${x - 5.5} ${y - 3})"/>`;
    return wrap('0 0 200 200', pint('#7d5732',
      [[84, 64, 12], [114, 62, -10], [58, 82, 10], [98, 86, 6], [140, 82, -8], [40, 104, 8], [74, 104, -6], [108, 106, 10], [140, 106, 6], [164, 104, -12]].map(one).join('')
      + leaf(98, 24, 34, 13, 74) + leaf(100, 22, 30, 12, -66)));
  }

  function peaches() {
    const one = ([x, y, r, tilt]) => `<g transform="translate(${x} ${y}) rotate(${tilt})">
      <path d="M0 ${n(-r * 0.86)} C${n(r * 0.6)} ${n(-r * 1.16)} ${n(r * 1.12)} ${n(-r * 0.5)} ${n(r * 1.02)} ${n(r * 0.12)} C${n(r * 0.92)} ${n(r * 0.8)} ${n(r * 0.35)} ${r} 0 ${n(r * 0.98)} C${n(-r * 0.6)} ${r} ${n(-r * 1.04)} ${n(r * 0.6)} ${n(-r * 1.02)} 0 C${-r} ${n(-r * 0.7)} ${n(-r * 0.5)} ${n(-r * 1.1)} 0 ${n(-r * 0.86)} Z" fill="url(#mk-peach)" stroke="#b34d3c" stroke-width="1.8"/>
      <path d="M0 ${n(-r * 0.84)} Q${n(-r * 0.5)} ${n(-r * 0.1)} ${n(-r * 0.12)} ${n(r * 0.7)}" fill="none" stroke="#b34d3c" stroke-opacity="0.75" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M0 ${n(-r * 0.82)} L2 ${n(-r * 1.14)}" stroke="#6b4f24" stroke-width="4" stroke-linecap="round"/>${leaf(2, -r * 1.0, r * 0.95, r * 0.34, 62)}</g>`;
    return wrap('0 0 200 200', pint('#7d5732',
      [[78, 62, 27, -8], [128, 64, 27, 8], [46, 98, 27, -10], [100, 98, 28, 4], [154, 98, 27, 10]].map(one).join('')));
  }

  function blueberries() {
    const rows = [[60, 4], [76, 6], [93, 8], [110, 9]];
    const balls = rows.flatMap(([y, k], row) => Array.from({ length: k }, (_, i) => [100 + (i - (k - 1) / 2) * 19.5 + (row % 2 ? 2 : -2), y + (i % 2 ? 4 : 0)]));
    const slat = y => `<rect x="8" y="${y}" width="184" height="29" rx="4" fill="url(#mk-pint)" stroke="#94683a" stroke-width="2.5"/>`;
    return wrap('0 0 200 200', `${shadow(100, 185, 94, 11)}
      <path d="M14 100 H186 V130 H14 Z" fill="#5b3b24"/>
      ${balls.map(([x, y]) => `<circle cx="${n(x)}" cy="${y}" r="12.5" fill="url(#mk-blue)" stroke="#24325c" stroke-width="1.4"/>
        <path transform="translate(${n(x + 2)} ${y - 2})" d="M0 -5 L1.6 -1.8 L5 -1.6 L2.4 0.8 L3.2 4.4 L0 2.4 L-3.2 4.4 L-2.4 0.8 L-5 -1.6 L-1.6 -1.8 Z" fill="#24325c"/>`).join('')}
      ${slat(118)}${slat(154)}
      <path d="M20 114 V186 M180 114 V186" stroke="#a8774c" stroke-width="12" stroke-linecap="round"/><path d="M20 126 v1 M20 166 v1 M180 126 v1 M180 166 v1" stroke="#5a4330" stroke-width="4" stroke-linecap="round"/>`);
  }

  // --- A price card, 120 by 84, on the same index card as K Math's cents cards ---
  function priceCard(value) {
    return wrap('0 0 120 84', `<rect x="2" y="4" width="116" height="78" rx="8" fill="#5a4330" fill-opacity="0.2"/>
      <rect x="0.75" y="0.75" width="115" height="77" rx="8" fill="#fffdf6" stroke="#d6c9b0" stroke-width="1.5"/>
      ${text(58, 58, 54, `<tspan font-size="38" dy="-7" fill="#7b7060">$</tspan><tspan dy="7" dx="2">${value}</tspan>`, '#3f3529')}`);
  }

  // --- The stall, drawn to the size of the space it fills: a wall, two posts and an awning 62 deep. ---
  function stall(w, h) {
    return wrap(`0 0 ${w} ${h}`, `<rect x="16" y="14" width="${w - 32}" height="${h - 14}" fill="#efe3cc"/>
      <path d="M32 58 H${w - 32} V74 H32 Z" fill="#5a4330" fill-opacity="0.07"/>
      <g filter="url(#mk-grain)"><rect x="12" y="14" width="20" height="${h - 14}" fill="url(#mk-walnut)"/><rect x="${w - 32}" y="14" width="20" height="${h - 14}" fill="url(#mk-walnut)"/></g>`);
  }
  function awning(w) {
    const count = Math.round(w / 100), s = w / count;
    const stripes = Array.from({ length: count }, (_, i) => `<path d="M${n(i * s)} 0 H${n(i * s + s)} V40 Q${n(i * s + s / 2)} 62 ${n(i * s)} 40 Z" fill="${i % 2 ? '#f6ecd6' : '#7f9a68'}"/>`).join('');
    return wrap(`0 0 ${w} 62`, `${stripes}<path d="M0 40 ${Array.from({ length: count }, () => `q${n(s / 2)} 22 ${n(s)} 0`).join(' ')}" fill="none" stroke="#4d6040" stroke-opacity="0.3" stroke-width="2.5"/>
      <rect width="${w}" height="6" fill="#4d6040" fill-opacity="0.28"/>`);
  }

  // --- Two shelves of five crates, 1000 by 388. SHELVES are the tops of the crate fronts. The fronts are a
  // separate drawing, so the food sits down inside the crates. ---
  const crateX = i => 48 + i * 182;
  const SHELVES = [162, 326];
  function shelves() {
    const insides = SHELVES.map(y => Array.from({ length: 5 }, (_, i) => `<path d="M${crateX(i) + 8} ${y - 26} H${crateX(i) + 168} L${crateX(i) + 176} ${y + 10} H${crateX(i)} Z" fill="url(#mk-inside)"/>`).join('')).join('');
    return wrap('0 0 1000 388', `<path d="M40 220 H960 V234 H40 Z" fill="#5a4330" fill-opacity="0.16"/>${insides}
      <g filter="url(#mk-grain)"><rect x="18" y="24" width="28" height="364" fill="url(#mk-walnut)"/><rect x="954" y="24" width="28" height="364" fill="url(#mk-walnut)"/></g>`, 'preserveAspectRatio="none"');
  }
  function shelvesFront() {
    const row = y => `${Array.from({ length: 5 }, (_, i) => `<rect x="${crateX(i)}" y="${y}" width="176" height="50" rx="3" fill="url(#mk-maple-front)"/><rect x="${crateX(i)}" y="${y}" width="176" height="8" rx="3" fill="url(#mk-maple-top)"/>`).join('')}
      <rect x="30" y="${y + 50}" width="940" height="12" fill="url(#mk-maple-top)"/>`;
    return wrap('0 0 1000 388', `<g filter="url(#mk-grain)">${SHELVES.map(row).join('')}</g>`, 'preserveAspectRatio="none"');
  }

  // --- Two plain shelves, 1000 by 388, for the market boxes. BOARDS are the tops of the boards. ---
  const BOARDS = [212, 376];
  function boxShelves() {
    return wrap('0 0 1000 388', `<path d="M40 224 H960 V238 H40 Z" fill="#5a4330" fill-opacity="0.16"/>
      <g filter="url(#mk-grain)"><rect x="18" y="24" width="28" height="364" fill="url(#mk-walnut)"/><rect x="954" y="24" width="28" height="364" fill="url(#mk-walnut)"/>
      ${BOARDS.map(y => `<rect x="30" y="${y}" width="940" height="12" fill="url(#mk-maple-top)"/>`).join('')}</g>`, 'preserveAspectRatio="none"');
  }
  // The small wooden holder a price card stands in once its box is sold.
  function cardHolder() {
    return wrap('0 0 80 11', '<rect x="0.75" y="0.75" width="78.5" height="9.5" rx="3" fill="url(#mk-maple-front)" stroke="#94683a" stroke-width="1.5"/>', 'preserveAspectRatio="none"');
  }

  // --- Her basket, 300 by 190: a woven market basket with a handle. The back and front are separate, so
  // what she buys sits between them. ---
  function basketBack() {
    return wrap('0 0 300 190', `${shadow(150, 180, 138, 10)}
      <path d="M46 86 C46 -14 254 -14 254 86" fill="none" stroke="#7d5430" stroke-width="13" stroke-linecap="round"/>
      <path d="M46 86 C46 -14 254 -14 254 86" fill="none" stroke="#c0925c" stroke-width="7" stroke-linecap="round" stroke-dasharray="9 5"/>
      <ellipse cx="150" cy="88" rx="132" ry="20" fill="url(#mk-inside)"/>`);
  }
  function basketFront() {
    const weave = Array.from({ length: 5 }, (_, r) => Array.from({ length: 13 }, (_, i) => {
      const y = 102 + r * 15, inset = 5 + r * 5.5, w = (264 - inset * 2) / 13;
      return `<rect x="${n(18 + inset + i * w)}" y="${y}" width="${n(w - 2)}" height="12" rx="5" fill="${(i + r) % 2 ? '#c99c66' : '#ae7f4b'}"/>`;
    }).join('')).join('');
    return wrap('0 0 300 190', `
      <path d="M18 88 Q150 118 282 88 L256 172 Q254 180 244 180 L56 180 Q46 180 44 172 Z" fill="#8d6338"/>
      <clipPath id="mk-basket"><path d="M18 88 Q150 118 282 88 L256 172 Q254 180 244 180 L56 180 Q46 180 44 172 Z"/></clipPath>
      <g clip-path="url(#mk-basket)">${weave}</g>
      <path d="M18 88 Q150 118 282 88" fill="none" stroke="#7d5430" stroke-width="13" stroke-linecap="round"/>
      <path d="M18 88 Q150 118 282 88" fill="none" stroke="#cda06b" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 5"/>`);
  }

  const PRODUCE = { banana, carrots, tomatoes, strawberries, grapes, oranges, watermelon, cherries, peaches, blueberries };

  // --- Market boxes, 260 by 170: a wooden box with three kinds of produce in it, each as [name, x, y, size]. ---
  function marketBox(food) {
    const slat = y => `<rect x="4" y="${y}" width="252" height="37" rx="4" fill="url(#mk-maple-front)" stroke="#94683a" stroke-width="2.5"/>`;
    return wrap('0 0 260 170', `${shadow(130, 167, 132, 8)}
      <path d="M14 74 H246 L254 104 H6 Z" fill="url(#mk-inside)"/>
      ${food.map(([name, x, y, size]) => `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 200 200">${PRODUCE[name]().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`).join('')}
      <g filter="url(#mk-grain)">${slat(88)}${slat(128)}</g>
      <path d="M16 86 V165 M244 86 V165" stroke="#a8774c" stroke-width="15"/><path d="M16 105 v1 M16 146 v1 M244 105 v1 M244 146 v1" stroke="#5a4330" stroke-width="5" stroke-linecap="round"/>`);
  }
  const BOXES = {
    'watermelon-box': () => marketBox([['watermelon', 78, -6, 122], ['carrots', -4, -8, 128], ['tomatoes', 140, 6, 122]]),
    'peach-box': () => marketBox([['banana', 62, -14, 132], ['strawberries', 4, 8, 120], ['peaches', 136, 6, 122]]),
    'cherry-box': () => marketBox([['grapes', 72, -10, 124], ['carrots', -2, -8, 128], ['cherries', 138, 4, 124]]),
    'grape-box': () => marketBox([['grapes', 70, -12, 124], ['tomatoes', 2, 8, 122], ['blueberries', 134, 8, 122]]),
    'orange-box': () => marketBox([['oranges', 72, -14, 122], ['strawberries', 2, 8, 122], ['blueberries', 134, 8, 122]]),
  };
  return {
    install, bill, WALLETS, walletBack, pocketStack, walletFront, counterTop, shopkeeper, shopkeeperArms, TRAY, tray, places,
    PRODUCE, BOXES, priceCard, cardHolder, stall, awning, crateX, SHELVES, shelves, shelvesFront, BOARDS, boxShelves, basketBack, basketFront,
  };
})();
