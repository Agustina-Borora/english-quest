// =====================================================================
// Escenarios dibujados en SVG: fondos de las lecciones y edificios del mapa
// =====================================================================
const SCENE_INFO = {
  house: { name: "House", es: "Casa", color: "#ff5fa2" },
  supermarket: { name: "Supermarket", es: "Supermercado", color: "#ff9f1c" },
  school: { name: "School", es: "Escuela", color: "#3a86ff" },
  park: { name: "Park", es: "Parque", color: "#2ecc71" },
  zoo: { name: "Zoo", es: "Zoológico", color: "#f7b500" },
  beach: { name: "Beach", es: "Playa", color: "#0fa3b1" },
  city: { name: "City", es: "Ciudad", color: "#5b6ee1" },
  restaurant: { name: "Restaurant", es: "Restaurante", color: "#e63946" },
  hospital: { name: "Hospital", es: "Hospital", color: "#2ec4b6" },
  stadium: { name: "Stadium", es: "Estadio", color: "#2a9d3f" },
  airport: { name: "Airport", es: "Aeropuerto", color: "#4361ee" },
  library: { name: "Library", es: "Biblioteca", color: "#8d5a3b" },
};

// Lugares donde se ubican las palabras dentro de cada escena (en %)
const SCENE_SLOTS = [
  [30, 80], [48, 72], [66, 81], [86, 74],
  [14, 42], [34, 54], [56, 52], [78, 50],
  [26, 24], [46, 28], [68, 24], [90, 30],
];

function _clouds(y) {
  return `<g fill="#fff" opacity=".9">
    <g transform="translate(180 ${y})"><ellipse cx="0" cy="0" rx="70" ry="30"/><ellipse cx="50" cy="-18" rx="50" ry="32"/><ellipse cx="100" cy="0" rx="60" ry="26"/></g>
    <g transform="translate(1180 ${y + 40})"><ellipse cx="0" cy="0" rx="60" ry="26"/><ellipse cx="45" cy="-16" rx="44" ry="28"/><ellipse cx="90" cy="0" rx="52" ry="22"/></g></g>`;
}
function _tree(x, y, s = 1, c = "#3fae49") {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-10" width="28" height="90" rx="8" fill="#8a5a3b"/>
    <circle cx="0" cy="-60" r="70" fill="${c}"/><circle cx="-50" cy="-20" r="48" fill="${c}"/><circle cx="50" cy="-24" r="50" fill="${c}"/>
    <circle cx="-20" cy="-80" r="20" fill="#fff" opacity=".15"/></g>`;
}
function _flowers(y, n = 12) {
  let s = "";
  const cols = ["#ff5fa2", "#ffd23f", "#fff", "#9b5de5"];
  for (let i = 0; i < n; i++) {
    const x = 60 + i * (1500 / n) + (i % 3) * 20;
    const yy = y + (i % 2) * 40;
    s += `<g transform="translate(${x} ${yy})"><line x1="0" y1="0" x2="0" y2="26" stroke="#2e8b3e" stroke-width="4"/>
      <circle r="9" fill="${cols[i % 4]}"/><circle r="4" fill="#ffb703"/></g>`;
  }
  return s;
}

const SCENE_BG = {
  house: () => `
    <rect width="1600" height="1000" fill="#ffe3ec"/>
    <g fill="#ffc2d4" opacity=".7">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i % 12) * 140 + ((Math.floor(i / 12) % 2) * 70) + 40}" cy="${Math.floor(i / 12) * 130 + 50}" r="10"/>`).join("")}</g>
    <rect y="640" width="1600" height="360" fill="#e0a875"/>
    ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${680 + i * 45}" x2="1600" y2="${680 + i * 45}" stroke="#c98d5b" stroke-width="4"/>`).join("")}
    <rect y="620" width="1600" height="26" fill="#fff"/>
    <g transform="translate(150 120)"><rect width="300" height="260" rx="12" fill="#8fd3ff" stroke="#fff" stroke-width="18"/>
      <line x1="150" y1="0" x2="150" y2="260" stroke="#fff" stroke-width="12"/><line x1="0" y1="130" x2="300" y2="130" stroke="#fff" stroke-width="12"/>
      <circle cx="230" cy="70" r="34" fill="#ffd23f"/>
      <path d="M-30 -20 Q60 120 -10 300 L-50 300 L-50 -20 Z" fill="#ff5fa2"/><path d="M330 -20 Q240 120 310 300 L350 300 L350 -20 Z" fill="#ff5fa2"/>
      <rect x="-60" y="-34" width="420" height="18" rx="9" fill="#9b5de5"/></g>
    <g transform="translate(1080 140)"><rect width="230" height="170" rx="10" fill="#fff" stroke="#c98d5b" stroke-width="14"/>
      <path d="M20 150 L90 60 L140 120 L170 90 L210 150 Z" fill="#2ecc71"/><circle cx="170" cy="45" r="20" fill="#ffd23f"/></g>
    <ellipse cx="800" cy="860" rx="520" ry="90" fill="#9b5de5" opacity=".35"/>
    <ellipse cx="800" cy="860" rx="440" ry="65" fill="#ff5fa2" opacity=".25"/>`,

  supermarket: () => `
    <rect width="1600" height="1000" fill="#e8fbff"/>
    <rect y="0" width="1600" height="90" fill="#ff9f1c"/>
    <text x="800" y="64" font-family="Fredoka, Arial" font-weight="700" font-size="54" fill="#fff" text-anchor="middle">SUPERMARKET</text>
    ${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 100} 90 h100 l-10 40 h-80 Z" fill="${i % 2 ? "#ff9f1c" : "#fff"}"/>`).join("")}
    ${[0, 1].map(k => `<g transform="translate(${k ? 860 : 80} 180)">
      <rect width="660" height="430" rx="14" fill="#b5651d"/><rect x="18" y="18" width="624" height="394" fill="#fde2c4"/>
      ${[120, 250, 380].map(y => `<rect x="10" y="${y}" width="640" height="16" fill="#b5651d"/>`).join("")}
      ${Array.from({ length: 24 }, (_, i) => { const row = Math.floor(i / 8); const cols = ["#ff4d6d", "#3a86ff", "#2ecc71", "#ffd23f", "#9b5de5", "#ff9f1c"];
        return `<rect x="${32 + (i % 8) * 76}" y="${46 + row * 130}" width="58" height="${70 - (i % 3) * 10}" rx="8" fill="${cols[(i + k) % 6]}" transform="translate(0 ${(i % 3) * 10})"/>`; }).join("")}
    </g>`).join("")}
    <rect y="640" width="1600" height="360" fill="#cfeff3"/>
    ${Array.from({ length: 64 }, (_, i) => `<rect x="${(i % 16) * 100}" y="${640 + Math.floor(i / 16) * 90}" width="100" height="90" fill="${(i + Math.floor(i / 16)) % 2 ? "#b8e4ea" : "#e6fafc"}"/>`).join("")}`,

  school: () => `
    <rect width="1600" height="1000" fill="#fff3c4"/>
    <g>${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 130} 20 l65 60 l65 -60" fill="${["#ff5fa2", "#3a86ff", "#2ecc71", "#ff9f1c"][i % 4]}"/>
      <text x="${i * 130 + 65}" y="58" font-family="Fredoka, Arial" font-weight="700" font-size="26" fill="#fff" text-anchor="middle">${"ABCDEFGHIJKLM"[i]}</text>`).join("")}
      <line x1="0" y1="20" x2="1600" y2="20" stroke="#8a5a3b" stroke-width="4"/></g>
    <g transform="translate(330 130)"><rect width="940" height="400" rx="16" fill="#8a5a3b"/><rect x="22" y="22" width="896" height="356" rx="8" fill="#2f6e4f"/>
      <text x="90" y="150" font-family="Fredoka, Arial" font-size="96" fill="#fff" opacity=".9">Hello!</text>
      <text x="560" y="140" font-family="Fredoka, Arial" font-size="70" fill="#ffd23f" opacity=".9">A B C</text>
      <text x="560" y="250" font-family="Fredoka, Arial" font-size="70" fill="#ff8ab9" opacity=".9">1 2 3</text>
      <path d="M90 230 Q250 300 420 220" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>
      <rect x="380" y="378" width="180" height="20" rx="6" fill="#c98d5b"/><rect x="400" y="370" width="40" height="12" rx="3" fill="#fff"/></g>
    <g transform="translate(1400 220)"><circle r="80" fill="#fff" stroke="#ff5fa2" stroke-width="14"/>
      <line x1="0" y1="0" x2="0" y2="-52" stroke="#2b1663" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="38" y2="10" stroke="#2b1663" stroke-width="8" stroke-linecap="round"/></g>
    <rect y="640" width="1600" height="360" fill="#c9a66b"/>
    ${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 220}" y1="640" x2="${i * 220 - 120}" y2="1000" stroke="#b08850" stroke-width="5"/>`).join("")}`,

  park: () => `
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#d6f2ff"/></linearGradient></defs>
    <rect width="1600" height="1000" fill="url(#sky)"/>
    <circle cx="1400" cy="130" r="80" fill="#ffd23f"/><circle cx="1400" cy="130" r="110" fill="#ffd23f" opacity=".25"/>
    ${_clouds(150)}
    <path d="M0 520 Q300 400 650 500 Q1000 600 1300 470 Q1480 410 1600 470 L1600 1000 L0 1000 Z" fill="#8bd46e"/>
    <path d="M0 640 Q400 560 800 640 Q1200 720 1600 620 L1600 1000 L0 1000 Z" fill="#6cc24a"/>
    <path d="M700 1000 Q760 820 820 700 Q860 640 980 640" stroke="#e8d3a3" stroke-width="90" fill="none" stroke-linecap="round"/>
    ${_tree(150, 520, 1.1)}${_tree(1450, 560, 1.2, "#34a853")}${_tree(1150, 470, .7, "#57c26a")}
    <g transform="translate(1180 760)"><rect width="260" height="22" rx="6" fill="#b5651d"/><rect y="40" width="260" height="22" rx="6" fill="#b5651d"/>
      <rect x="20" y="62" width="16" height="60" fill="#7a4a2a"/><rect x="224" y="62" width="16" height="60" fill="#7a4a2a"/></g>
    ${_flowers(860)}`,

  zoo: () => `
    <defs><linearGradient id="zsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd59e"/><stop offset="1" stop-color="#fff1d6"/></linearGradient></defs>
    <rect width="1600" height="1000" fill="url(#zsky)"/>
    <circle cx="260" cy="150" r="80" fill="#ff9f1c" opacity=".8"/>
    ${_clouds(120)}
    <path d="M0 560 Q400 470 800 540 Q1200 610 1600 520 L1600 1000 L0 1000 Z" fill="#a8d672"/>
    <rect y="700" width="1600" height="300" fill="#8cc152"/>
    ${_tree(120, 560, .9, "#5aa832")}${_tree(1480, 540, 1, "#4f9a2b")}
    <g transform="translate(560 180)"><rect x="0" y="40" width="40" height="440" fill="#8a5a3b"/><rect x="440" y="40" width="40" height="440" fill="#8a5a3b"/>
      <path d="M-20 60 Q240 -60 500 60 L500 120 Q240 0 -20 120 Z" fill="#2ecc71"/>
      <text x="240" y="92" font-family="Fredoka, Arial" font-weight="700" font-size="80" fill="#fff" text-anchor="middle">ZOO</text></g>
    ${Array.from({ length: 33 }, (_, i) => `<rect x="${i * 50}" y="600" width="18" height="120" rx="6" fill="#c98d5b"/>`).join("")}
    <rect y="630" width="1600" height="14" fill="#a8743f"/><rect y="680" width="1600" height="14" fill="#a8743f"/>
    <ellipse cx="300" cy="880" rx="200" ry="60" fill="#5bc0eb" opacity=".8"/>
    <g fill="#9e9e9e"><ellipse cx="1300" cy="860" rx="120" ry="60"/><ellipse cx="1400" cy="880" rx="80" ry="45" fill="#b5b5b5"/></g>`,

  beach: () => `
    <defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ec8ff"/><stop offset="1" stop-color="#c9efff"/></linearGradient></defs>
    <rect width="1600" height="1000" fill="url(#bsky)"/>
    <circle cx="1350" cy="150" r="90" fill="#ffd23f"/>
    ${_clouds(130)}
    <rect y="430" width="1600" height="260" fill="#1fa2d6"/>
    ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 12 }, (_, i) => `<path d="M${i * 140 + (r % 2) * 70} ${470 + r * 55} q35 -22 70 0" stroke="#fff" stroke-width="6" fill="none" opacity=".6"/>`).join("")).join("")}
    <g transform="translate(1050 420)"><path d="M0 0 L160 0 L130 40 L30 40 Z" fill="#ff4d6d"/><rect x="72" y="-120" width="8" height="120" fill="#555"/><path d="M80 -120 L80 -20 L150 -30 Z" fill="#fff"/></g>
    <path d="M0 640 Q400 600 800 650 Q1200 700 1600 630 L1600 1000 L0 1000 Z" fill="#f6d79b"/>
    <g transform="translate(220 560)"><path d="M0 0 Q20 -200 70 -330" stroke="#8a5a3b" stroke-width="30" fill="none" stroke-linecap="round"/>
      <g transform="translate(70 -330)" fill="#2ecc71"><path d="M0 0 Q-120 -40 -200 40 Q-100 0 0 10Z"/><path d="M0 0 Q120 -50 210 30 Q110 -5 0 10Z"/><path d="M0 0 Q-40 -110 -140 -130 Q-50 -60 -5 5Z"/><path d="M0 0 Q60 -110 160 -120 Q60 -50 5 5Z"/></g></g>
    <g transform="translate(1250 700)"><path d="M-160 0 Q0 -150 160 0 Z" fill="#ff5fa2"/><path d="M-160 0 Q-80 -110 0 -150 Q-40 -70 -53 0 Z" fill="#fff" opacity=".6"/><path d="M53 0 Q40 -70 0 -150 Q80 -110 160 0 Z" fill="#fff" opacity=".6"/><rect x="-5" y="0" width="10" height="200" fill="#8a5a3b"/></g>`,
  city: () => `
    <defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec8ff"/><stop offset="1" stop-color="#e3f4ff"/></linearGradient></defs>
    <rect width="1600" height="1000" fill="url(#csky)"/>
    <circle cx="1460" cy="110" r="70" fill="#ffd23f"/>
    ${_clouds(110)}
    ${[[0, 300, 230, "#9fb4e8"], [210, 200, 190, "#b8a4ef"], [380, 340, 220, "#8fb8de"], [580, 240, 170, "#c3b2f0"], [740, 380, 240, "#93a8e0"], [960, 260, 200, "#aac4ec"], [1150, 330, 210, "#b6a3e8"], [1350, 220, 260, "#9cb9e6"]].map(([x, h, w, c]) => `
      <rect x="${x}" y="${640 - h - 60}" width="${w}" height="${h + 60}" fill="${c}"/>
      ${Array.from({ length: Math.floor(h / 70) * Math.floor(w / 55) }, (_, i) => { const cols = Math.floor(w / 55);
        return `<rect x="${x + 18 + (i % cols) * 55}" y="${640 - h - 30 + Math.floor(i / cols) * 70}" width="30" height="40" rx="4" fill="${(i * 7) % 5 ? "#fff" : "#ffe28a"}" opacity=".85"/>`; }).join("")}`).join("")}
    <g transform="translate(250 470)"><rect width="300" height="170" fill="#ff7b9c"/><rect x="-10" y="-30" width="320" height="40" rx="8" fill="#e63973"/>
      <text x="150" y="-2" font-family="Fredoka, Arial" font-weight="700" font-size="30" fill="#fff" text-anchor="middle">BAKERY</text>
      <rect x="30" y="40" width="110" height="90" rx="6" fill="#8fd3ff" stroke="#fff" stroke-width="6"/><rect x="180" y="50" width="70" height="120" rx="6" fill="#9b5de5"/></g>
    <g transform="translate(980 490)"><rect width="320" height="150" fill="#ffd166"/><rect x="-10" y="-30" width="340" height="40" rx="8" fill="#f4a261"/>
      <text x="160" y="-2" font-family="Fredoka, Arial" font-weight="700" font-size="30" fill="#fff" text-anchor="middle">BOOKSHOP</text>
      <rect x="30" y="30" width="150" height="90" rx="6" fill="#8fd3ff" stroke="#fff" stroke-width="6"/><rect x="220" y="30" width="70" height="120" rx="6" fill="#3a86ff"/></g>
    <rect y="640" width="1600" height="60" fill="#d9d9e3"/>
    <rect y="700" width="1600" height="300" fill="#555b6e"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 190 + 30}" y="842" width="110" height="16" rx="6" fill="#fff" opacity=".8"/>`).join("")}
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${640 + i * 46}" y="712" width="28" height="110" fill="#fff" opacity=".9"/>`).join("")}
    <g transform="translate(590 400)"><rect x="-8" y="0" width="16" height="250" fill="#444"/><rect x="-30" y="-10" width="60" height="150" rx="14" fill="#2b2d42"/>
      <circle cy="25" r="17" fill="#ff4d6d"/><circle cy="65" r="17" fill="#ffd23f" opacity=".4"/><circle cy="105" r="17" fill="#2ecc71" opacity=".4"/></g>
    <g transform="translate(1340 640)"><rect x="0" y="-150" width="10" height="150" fill="#666"/><circle cx="5" cy="-160" r="34" fill="#3a86ff" stroke="#fff" stroke-width="6"/>
      <text x="5" y="-149" font-family="Fredoka, Arial" font-weight="700" font-size="30" fill="#fff" text-anchor="middle">B</text></g>`,

  restaurant: () => `
    <rect width="1600" height="1000" fill="#fff1e0"/>
    <rect width="1600" height="300" fill="#ffe0c2"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 100}" y="0" width="50" height="300" fill="#ffd3ad" opacity=".6"/>`).join("")}
    <rect y="300" width="1600" height="16" fill="#c0772f"/>
    ${[260, 800, 1340].map(x => `<g transform="translate(${x} 0)"><line x1="0" y1="0" x2="0" y2="110" stroke="#555" stroke-width="5"/>
      <path d="M-60 170 Q0 90 60 170 Z" fill="#e63946"/><ellipse cx="0" cy="172" rx="22" ry="10" fill="#ffe28a"/></g>`).join("")}
    <g transform="translate(560 60)"><rect width="480" height="110" rx="20" fill="#e63946"/><rect x="12" y="12" width="456" height="86" rx="14" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/>
      <text x="240" y="74" font-family="Fredoka, Arial" font-weight="700" font-size="56" fill="#fff" text-anchor="middle">RESTAURANT</text></g>
    <g transform="translate(90 200)"><rect width="300" height="360" rx="16" fill="#8a5a3b"/><rect x="16" y="16" width="268" height="328" rx="8" fill="#2f3e46"/>
      <text x="150" y="80" font-family="Fredoka, Arial" font-weight="700" font-size="48" fill="#ffd23f" text-anchor="middle">MENU</text>
      ${["Pizza", "Burger", "Salad", "Juice"].map((t, i) => `<text x="40" y="${150 + i * 50}" font-family="Fredoka, Arial" font-size="32" fill="#fff" opacity=".9">${t}</text>
        <text x="260" y="${150 + i * 50}" font-family="Fredoka, Arial" font-size="32" fill="#ff8ab9" text-anchor="end">$${5 + i}</text>`).join("")}</g>
    <g transform="translate(1180 210)"><rect width="320" height="250" rx="12" fill="#8fd3ff" stroke="#fff" stroke-width="16"/>
      <line x1="160" y1="0" x2="160" y2="250" stroke="#fff" stroke-width="10"/>
      <path d="M0 250 L70 160 L130 210 L200 130 L320 250 Z" fill="#7bc96f"/><circle cx="250" cy="70" r="28" fill="#ffd23f"/></g>
    <rect y="640" width="1600" height="360" fill="#f7d6b0"/>
    ${Array.from({ length: 64 }, (_, i) => `<rect x="${(i % 16) * 100}" y="${640 + Math.floor(i / 16) * 90}" width="100" height="90" fill="${(i + Math.floor(i / 16)) % 2 ? "#e9b98a" : "#fbe6cc"}"/>`).join("")}
    ${[420, 1000].map(x => `<g transform="translate(${x} 560)"><path d="M0 0 h260 l20 70 h-300 Z" fill="#fff"/>
      ${Array.from({ length: 7 }, (_, i) => `<rect x="${-14 + i * 42}" y="10" width="21" height="60" fill="#e63946" opacity=".75"/>`).join("")}
      <rect x="-20" y="0" width="300" height="12" rx="4" fill="#fff"/><rect x="40" y="70" width="14" height="110" fill="#8a5a3b"/><rect x="206" y="70" width="14" height="110" fill="#8a5a3b"/>
      <ellipse cx="130" cy="-6" rx="46" ry="12" fill="#fff" stroke="#ddd" stroke-width="3"/></g>`).join("")}`,

  hospital: () => `
    <rect width="1600" height="1000" fill="#e6fbf8"/>
    <rect y="420" width="1600" height="220" fill="#c9f2ec"/>
    <rect y="410" width="1600" height="14" fill="#2ec4b6"/>
    <g transform="translate(600 60)"><rect width="400" height="110" rx="20" fill="#fff" stroke="#2ec4b6" stroke-width="8"/>
      <g transform="translate(70 55)"><rect x="-14" y="-38" width="28" height="76" rx="4" fill="#ff4d6d"/><rect x="-38" y="-14" width="76" height="28" rx="4" fill="#ff4d6d"/></g>
      <text x="245" y="74" font-family="Fredoka, Arial" font-weight="700" font-size="52" fill="#1a7f76" text-anchor="middle">HOSPITAL</text></g>
    <g transform="translate(120 140)"><rect width="300" height="240" rx="12" fill="#8fd3ff" stroke="#fff" stroke-width="16"/>
      <line x1="150" y1="0" x2="150" y2="240" stroke="#fff" stroke-width="10"/><circle cx="80" cy="70" r="26" fill="#ffd23f"/>
      ${_clouds(0).replace('translate(180 0)', 'translate(160 150) scale(.5)').replace('translate(1180 40)', 'translate(-999 0)')}</g>
    <g transform="translate(1330 230)"><circle r="80" fill="#fff" stroke="#2ec4b6" stroke-width="14"/>
      <line x1="0" y1="0" x2="0" y2="-52" stroke="#2b1663" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="34" y2="22" stroke="#2b1663" stroke-width="8" stroke-linecap="round"/></g>
    <g transform="translate(1100 140)"><rect width="110" height="150" rx="10" fill="#fff" stroke="#c9f2ec" stroke-width="6"/>
      ${[0, 1, 2, 3].map(i => `<rect x="18" y="${24 + i * 30}" width="${74 - (i % 2) * 24}" height="10" rx="5" fill="#2ec4b6" opacity=".6"/>`).join("")}</g>
    <rect y="640" width="1600" height="360" fill="#dff3f7"/>
    ${Array.from({ length: 64 }, (_, i) => `<rect x="${(i % 16) * 100}" y="${640 + Math.floor(i / 16) * 90}" width="98" height="88" fill="#eefafc"/>`).join("")}
    <g transform="translate(560 470)"><rect x="0" y="40" width="460" height="70" rx="14" fill="#fff"/><rect x="-10" y="20" width="60" height="150" rx="12" fill="#2ec4b6"/>
      <rect x="410" y="50" width="60" height="120" rx="12" fill="#2ec4b6"/><rect x="60" y="14" width="120" height="50" rx="22" fill="#fff" stroke="#c9f2ec" stroke-width="4"/>
      <path d="M180 30 Q300 10 400 36 L400 70 L180 70 Z" fill="#8ecae6"/><rect x="40" y="110" width="12" height="80" fill="#9aa"/><rect x="410" y="110" width="12" height="80" fill="#9aa"/>
      <circle cx="46" cy="196" r="10" fill="#555"/><circle cx="416" cy="196" r="10" fill="#555"/></g>
    <g transform="translate(1120 400)"><rect x="-4" y="0" width="8" height="260" fill="#9aa"/><rect x="-40" y="-4" width="80" height="8" rx="4" fill="#9aa"/>
      <rect x="18" y="4" width="34" height="56" rx="10" fill="#cdeffd" stroke="#8ecae6" stroke-width="4"/><path d="M-30 256 h60" stroke="#9aa" stroke-width="10" stroke-linecap="round"/></g>`,

  stadium: () => `
    <defs><linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7cff"/><stop offset="1" stop-color="#a9c4ff"/></linearGradient></defs>
    <rect width="1600" height="1000" fill="url(#ssky)"/>
    ${[180, 1420].map(x => `<g transform="translate(${x} 0)"><rect x="-8" y="60" width="16" height="320" fill="#6c757d"/><rect x="-60" y="30" width="120" height="50" rx="8" fill="#343a40"/>
      ${[-36, -12, 12, 36].map(dx => `<circle cx="${dx}" cy="55" r="9" fill="#fff8b0"/>`).join("")}</g>`).join("")}
    <path d="M0 220 Q800 120 1600 220 L1600 520 L0 520 Z" fill="#3d405b"/>
    ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 40 }, (_, i) => { const cols = ["#ff5fa2", "#ffd23f", "#fff", "#3a86ff", "#ff9f1c", "#2ecc71"];
      return `<circle cx="${i * 41 + 12 + (r % 2) * 20}" cy="${270 + r * 42 - Math.sin(i / 39 * Math.PI) * 50 * (1 - r / 8)}" r="12" fill="${cols[(i * 3 + r * 5) % 6]}"/>`; }).join("")).join("")}
    <g transform="translate(600 40)"><rect width="400" height="150" rx="16" fill="#1d1e2c" stroke="#ffd23f" stroke-width="8"/>
      <text x="100" y="56" font-family="Fredoka, Arial" font-weight="700" font-size="30" fill="#fff" text-anchor="middle">HOME</text>
      <text x="300" y="56" font-family="Fredoka, Arial" font-weight="700" font-size="30" fill="#fff" text-anchor="middle">AWAY</text>
      <text x="200" y="125" font-family="Fredoka, Arial" font-weight="700" font-size="70" fill="#ffd23f" text-anchor="middle">2 - 1</text></g>
    <rect y="510" width="1600" height="30" fill="#e63946"/>
    <rect y="540" width="1600" height="460" fill="#3fae49"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 200}" y="540" width="100" height="460" fill="#4cbb55"/>`).join("")}
    <g fill="none" stroke="#fff" stroke-width="8" opacity=".9"><line x1="800" y1="540" x2="800" y2="1000"/><ellipse cx="800" cy="780" rx="170" ry="90"/>
      <rect x="-10" y="640" width="190" height="260"/><rect x="1420" y="640" width="190" height="260"/></g>
    <g transform="translate(40 600)" stroke="#fff" stroke-width="10" fill="none"><path d="M0 0 h70 v220 h-70"/>
      ${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="70" y2="${i * 50}" stroke-width="2"/>`).join("")}</g>
    <g transform="translate(1560 600)" stroke="#fff" stroke-width="10" fill="none"><path d="M0 0 h-70 v220 h70"/>
      ${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="-70" y2="${i * 50}" stroke-width="2"/>`).join("")}</g>`,

  airport: () => `
    <rect width="1600" height="1000" fill="#eef1fb"/>
    <g transform="translate(60 60)"><rect width="1480" height="480" rx="20" fill="#9ad7ff"/>
      <rect y="330" width="1480" height="150" fill="#7a8193"/><rect y="400" width="1480" height="10" fill="#fff" opacity=".7"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${40 + i * 150}" y="360" width="80" height="10" fill="#fff"/>`).join("")}
      <g transform="translate(560 170) rotate(-12)"><ellipse cx="0" cy="0" rx="240" ry="38" fill="#fff"/><path d="M-60 0 L40 -150 L90 -150 L50 0 Z" fill="#dfe6f5"/>
        <path d="M-60 10 L40 140 L90 140 L50 10 Z" fill="#cfd8ee"/><path d="M-210 -10 L-250 -110 L-200 -110 L-150 -10 Z" fill="#4361ee"/>
        ${Array.from({ length: 8 }, (_, i) => `<circle cx="${-120 + i * 36}" cy="-8" r="8" fill="#4361ee" opacity=".8"/>`).join("")}<path d="M215 -18 Q248 0 215 18 Z" fill="#4361ee"/></g>
      ${_clouds(80).replace('translate(1180 120)', 'translate(1060 120)')}
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 296 - 8}" y="0" width="16" height="480" fill="#c5cbe0"/>`).join("")}</g>
    <g transform="translate(1100 580)"><rect width="440" height="200" rx="14" fill="#1d1e2c"/>
      <text x="24" y="44" font-family="Fredoka, Arial" font-weight="700" font-size="28" fill="#ffd23f">DEPARTURES</text>
      ${[["London", "10:30"], ["New York", "12:15"], ["Paris", "14:40"]].map(([c, t], i) => `<text x="24" y="${92 + i * 40}" font-family="Fredoka, Arial" font-size="26" fill="#fff">${c}</text>
        <text x="410" y="${92 + i * 40}" font-family="Fredoka, Arial" font-size="26" fill="#7ee081" text-anchor="end">${t}</text>`).join("")}</g>
    <rect y="800" width="1600" height="200" fill="#c7cde3"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 100}" y="800" width="98" height="200" fill="#d6dbee"/>`).join("")}
    <g transform="translate(120 650)">${Array.from({ length: 5 }, (_, i) => `<g transform="translate(${i * 110} 0)"><rect width="96" height="90" rx="16" fill="#4361ee"/><rect y="70" width="96" height="40" rx="10" fill="#3a56d4"/></g>`).join("")}
      <rect x="-10" y="110" width="560" height="14" rx="6" fill="#8d99ae"/><rect x="20" y="124" width="12" height="40" fill="#8d99ae"/><rect x="510" y="124" width="12" height="40" fill="#8d99ae"/></g>
    <g transform="translate(800 690)"><rect width="130" height="170" rx="18" fill="#ff9f1c"/><rect x="40" y="-40" width="50" height="44" rx="10" fill="none" stroke="#555" stroke-width="8"/>
      <line x1="30" y1="20" x2="30" y2="150" stroke="#fff" stroke-width="6" opacity=".5"/><line x1="100" y1="20" x2="100" y2="150" stroke="#fff" stroke-width="6" opacity=".5"/>
      <circle cx="25" cy="176" r="10" fill="#333"/><circle cx="105" cy="176" r="10" fill="#333"/></g>`,

  library: () => `
    <rect width="1600" height="1000" fill="#fbf1e3"/>
    <g transform="translate(600 40)"><rect width="400" height="96" rx="18" fill="#8d5a3b"/>
      <text x="200" y="66" font-family="Fredoka, Arial" font-weight="700" font-size="50" fill="#fff3d6" text-anchor="middle">LIBRARY</text></g>
    ${[[40, 420], [1140, 420]].map(([x, w]) => `<g transform="translate(${x} 160)"><rect width="${w}" height="480" rx="10" fill="#8d5a3b"/>
      <rect x="16" y="16" width="${w - 32}" height="448" fill="#6b4226"/>
      ${[0, 1, 2, 3].map(r => `<rect x="10" y="${126 + r * 112}" width="${w - 20}" height="14" fill="#a0693f"/>
        ${Array.from({ length: Math.floor((w - 40) / 30) }, (_, i) => { const cols = ["#e63946", "#3a86ff", "#ffd23f", "#2ecc71", "#9b5de5", "#ff9f1c", "#0fa3b1", "#ff5fa2"];
          const h = 70 + ((i * 7 + r * 3) % 4) * 8; return `<rect x="${22 + i * 30}" y="${126 + r * 112 - h}" width="26" height="${h}" rx="3" fill="${cols[(i * 3 + r) % 8]}"/><rect x="${26 + i * 30}" y="${126 + r * 112 - h + 12}" width="18" height="5" fill="#fff" opacity=".5"/>`; }).join("")}`).join("")}</g>`).join("")}
    <g transform="translate(540 180)"><rect width="520" height="300" rx="12" fill="#8fd3ff" stroke="#8d5a3b" stroke-width="16"/>
      <path d="M0 50 Q260 -40 520 50" fill="none" stroke="#8d5a3b" stroke-width="10"/><line x1="260" y1="0" x2="260" y2="300" stroke="#8d5a3b" stroke-width="10"/>
      ${_tree(130, 240, .6, "#57c26a")}${_tree(400, 250, .5, "#3fae49")}</g>
    <g transform="translate(800 530)"><text x="0" y="40" font-family="Fredoka, Arial" font-weight="700" font-size="44" fill="#8d5a3b" text-anchor="middle" opacity=".8">Shhh!</text></g>
    <rect y="640" width="1600" height="360" fill="#c98d5b"/>
    ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${680 + i * 45}" x2="1600" y2="${680 + i * 45}" stroke="#b07a48" stroke-width="4"/>`).join("")}
    <ellipse cx="800" cy="880" rx="560" ry="90" fill="#e63946" opacity=".25"/>
    <g transform="translate(1100 575) scale(.8)"><rect x="-6" y="0" width="12" height="80" fill="#555"/><path d="M-50 0 L50 0 L30 -50 L-30 -50 Z" fill="#2ecc71"/><ellipse cx="0" cy="80" rx="40" ry="10" fill="#555"/></g>
    <g transform="translate(500 565) scale(.7)"><circle r="56" fill="#3a86ff"/><path d="M-30 -30 Q-10 -10 -26 14 Q0 20 10 -6 Q30 -20 20 -44 Q-6 -40 -30 -30Z" fill="#2ecc71"/>
      <path d="M14 20 Q30 30 26 44 Q10 40 14 20Z" fill="#2ecc71"/><rect x="-6" y="56" width="12" height="40" fill="#8d5a3b"/><rect x="-40" y="92" width="80" height="12" rx="6" fill="#8d5a3b"/></g>`,
};

// Escenarios que creó la profe con sus imágenes (vienen del servidor en window.CUSTOM_SCENES)
const CUSTOM = window.CUSTOM_SCENES || {};
Object.entries(CUSTOM).forEach(([k, c]) => { SCENE_INFO[k] = { name: c.name, es: c.name, color: "#5b2bd6" }; });

function sceneSlots(scene) {
  const c = CUSTOM[scene];
  return c && c.slots && c.slots.length ? c.slots : SCENE_SLOTS;
}

function sceneSVG(scene) {
  const c = CUSTOM[scene];
  if (c) return `<img class="scene-bg" src="${esc(c.img)}" alt="${esc(c.name)}">`;
  const draw = SCENE_BG[scene] || SCENE_BG.house;
  return `<svg class="scene-bg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${draw()}</svg>`;
}

// ---------- Edificios del mapa (viewBox 0 0 200 200)
const BUILDINGS = {
  house: `<ellipse cx="100" cy="186" rx="80" ry="12" fill="#000" opacity=".15"/>
    <rect x="132" y="38" width="20" height="44" fill="#a33b3b"/>
    <rect x="38" y="88" width="124" height="96" rx="6" fill="#ffd6e0"/>
    <path d="M24 96 L100 28 L176 96 Z" fill="#ff4d6d"/><path d="M24 96 L100 28 L176 96" fill="none" stroke="#c9184a" stroke-width="8" stroke-linejoin="round"/>
    <rect x="84" y="128" width="34" height="56" rx="6" fill="#9b5de5"/><circle cx="110" cy="158" r="3" fill="#ffd23f"/>
    <rect x="50" y="112" width="26" height="26" rx="4" fill="#8fd3ff" stroke="#fff" stroke-width="4"/><rect x="126" y="112" width="26" height="26" rx="4" fill="#8fd3ff" stroke="#fff" stroke-width="4"/>`,
  supermarket: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="16" y="70" width="168" height="114" rx="6" fill="#fff1d6"/>
    <rect x="10" y="44" width="180" height="34" rx="8" fill="#ff9f1c"/>
    <text x="100" y="69" font-family="Fredoka, Arial" font-weight="700" font-size="22" fill="#fff" text-anchor="middle">MARKET</text>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${16 + i * 18.6} 78 h18.6 v14 q-9.3 10 -18.6 0 Z" fill="${i % 2 ? "#ff4d6d" : "#fff"}"/>`).join("")}
    <rect x="30" y="108" width="54" height="76" rx="4" fill="#8fd3ff" stroke="#fff" stroke-width="4"/>
    <rect x="98" y="108" width="72" height="44" rx="4" fill="#8fd3ff" stroke="#fff" stroke-width="4"/>
    <circle cx="120" cy="136" r="9" fill="#ff4d6d"/><circle cx="138" cy="138" r="8" fill="#ffd23f"/><circle cx="155" cy="136" r="9" fill="#2ecc71"/>`,
  school: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="14" y="86" width="172" height="98" rx="6" fill="#ffe08a"/>
    <path d="M56 86 L100 36 L144 86 Z" fill="#3a86ff"/><rect x="70" y="80" width="60" height="104" fill="#fff3c4"/>
    <circle cx="100" cy="100" r="14" fill="#fff" stroke="#3a86ff" stroke-width="4"/><path d="M100 100 L100 92 M100 100 L106 103" stroke="#2b1663" stroke-width="3" stroke-linecap="round"/>
    <rect x="88" y="140" width="24" height="44" rx="4" fill="#ff5fa2"/>
    <line x1="100" y1="36" x2="100" y2="10" stroke="#555" stroke-width="4"/><path d="M100 10 L126 18 L100 26 Z" fill="#ff4d6d"/>
    ${[26, 146].map(x => `<rect x="${x}" y="106" width="26" height="22" rx="3" fill="#8fd3ff" stroke="#fff" stroke-width="3"/><rect x="${x}" y="142" width="26" height="22" rx="3" fill="#8fd3ff" stroke="#fff" stroke-width="3"/>`).join("")}`,
  park: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="92" y="110" width="16" height="74" rx="6" fill="#8a5a3b"/>
    <circle cx="100" cy="82" r="50" fill="#34a853"/><circle cx="66" cy="108" r="32" fill="#3fae49"/><circle cx="134" cy="108" r="34" fill="#3fae49"/>
    <circle cx="84" cy="62" r="12" fill="#fff" opacity=".2"/>
    <rect x="128" y="158" width="58" height="8" rx="3" fill="#b5651d"/><rect x="128" y="146" width="58" height="8" rx="3" fill="#b5651d"/>
    <rect x="134" y="166" width="6" height="18" fill="#7a4a2a"/><rect x="174" y="166" width="6" height="18" fill="#7a4a2a"/>
    ${[[24, 176, "#ff5fa2"], [40, 182, "#ffd23f"], [56, 176, "#fff"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y}" r="3" fill="#ff9f1c"/>`).join("")}`,
  zoo: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="22" y="70" width="20" height="114" fill="#8a5a3b"/><rect x="158" y="70" width="20" height="114" fill="#8a5a3b"/>
    <path d="M12 86 Q100 20 188 86 L188 110 Q100 46 12 110 Z" fill="#2ecc71"/>
    <text x="100" y="92" font-family="Fredoka, Arial" font-weight="700" font-size="30" fill="#fff" text-anchor="middle">ZOO</text>
    <g transform="translate(92 98)"><rect x="6" y="20" width="12" height="60" rx="5" fill="#f7b500"/><ellipse cx="12" cy="18" rx="16" ry="10" fill="#f7b500"/>
      <circle cx="8" cy="40" r="3" fill="#a0602b"/><circle cx="14" cy="56" r="3" fill="#a0602b"/><circle cx="6" cy="16" r="2" fill="#2b1663"/></g>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${46 + i * 19}" y="150" width="8" height="34" rx="3" fill="#c98d5b"/>`).join("")}`,
  beach: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <path d="M10 160 Q100 140 190 160 L190 184 L10 184 Z" fill="#f6d79b"/>
    <path d="M10 150 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 q20 -12 30 -6 L190 160 Q100 140 10 160 Z" fill="#1fa2d6"/>
    <path d="M60 164 Q80 80 76 48" stroke="#8a5a3b" stroke-width="10" fill="none" stroke-linecap="round"/>
    <g transform="translate(76 48)" fill="#2ecc71"><path d="M0 0 Q-40 -14 -66 14 Q-34 0 0 4Z"/><path d="M0 0 Q40 -16 70 10 Q36 -2 0 4Z"/><path d="M0 0 Q-12 -36 -46 -42 Q-16 -20 -2 2Z"/><path d="M0 0 Q20 -36 54 -38 Q20 -16 2 2Z"/></g>
    <g transform="translate(140 120)"><path d="M-40 0 Q0 -44 40 0 Z" fill="#ff5fa2"/><rect x="-2" y="0" width="4" height="56" fill="#555"/></g>`,
  city: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="18" y="80" width="50" height="104" rx="4" fill="#8fb8de"/><rect x="62" y="30" width="60" height="154" rx="4" fill="#5b6ee1"/><rect x="118" y="64" width="62" height="120" rx="4" fill="#b8a4ef"/>
    ${[0, 1, 2, 3, 4].map(r => [0, 1].map(c => `<rect x="${72 + c * 24}" y="${44 + r * 26}" width="14" height="16" rx="2" fill="#ffe28a"/>`).join("")).join("")}
    ${[0, 1, 2].map(r => `<rect x="28" y="${96 + r * 26}" width="12" height="14" rx="2" fill="#fff"/><rect x="46" y="${96 + r * 26}" width="12" height="14" rx="2" fill="#fff"/>
      <rect x="130" y="${80 + r * 30}" width="14" height="16" rx="2" fill="#fff"/><rect x="154" y="${80 + r * 30}" width="14" height="16" rx="2" fill="#fff"/>`).join("")}
    <line x1="92" y1="30" x2="92" y2="10" stroke="#555" stroke-width="4"/><circle cx="92" cy="9" r="4" fill="#ff4d6d"/>`,
  restaurant: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="20" y="62" width="160" height="122" rx="6" fill="#fff1e0"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${20 + i * 20} 62 h20 v20 q-10 10 -20 0 Z" fill="${i % 2 ? "#e63946" : "#fff"}"/>`).join("")}
    <rect x="16" y="38" width="168" height="28" rx="8" fill="#e63946"/>
    <text x="100" y="59" font-family="Fredoka, Arial" font-weight="700" font-size="17" fill="#fff" text-anchor="middle">RESTAURANT</text>
    <rect x="32" y="102" width="64" height="50" rx="4" fill="#8fd3ff" stroke="#fff" stroke-width="4"/><rect x="118" y="112" width="46" height="72" rx="4" fill="#8a5a3b"/>
    <circle cx="64" cy="128" r="14" fill="#fff"/><circle cx="64" cy="128" r="8" fill="#ffd23f"/>`,
  hospital: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="18" y="56" width="164" height="128" rx="6" fill="#fff"/><rect x="18" y="56" width="164" height="16" fill="#2ec4b6"/>
    <rect x="80" y="20" width="40" height="40" rx="8" fill="#fff" stroke="#2ec4b6" stroke-width="4"/>
    <rect x="95" y="26" width="10" height="28" rx="2" fill="#ff4d6d"/><rect x="86" y="35" width="28" height="10" rx="2" fill="#ff4d6d"/>
    ${[0, 1].map(r => [30, 58, 124, 152].map(x => `<rect x="${x}" y="${84 + r * 34}" width="20" height="22" rx="3" fill="#8fd3ff"/>`).join("")).join("")}
    <rect x="82" y="128" width="36" height="56" rx="4" fill="#2ec4b6"/><line x1="100" y1="128" x2="100" y2="184" stroke="#fff" stroke-width="3"/>`,
  stadium: `<ellipse cx="100" cy="186" rx="90" ry="12" fill="#000" opacity=".15"/>
    <path d="M10 100 Q100 40 190 100 L190 160 Q100 200 10 160 Z" fill="#e63946"/>
    <ellipse cx="100" cy="128" rx="74" ry="38" fill="#3fae49"/>
    <ellipse cx="100" cy="128" rx="74" ry="38" fill="none" stroke="#fff" stroke-width="3"/><line x1="100" y1="90" x2="100" y2="166" stroke="#fff" stroke-width="3"/><circle cx="100" cy="128" r="12" fill="none" stroke="#fff" stroke-width="3"/>
    ${[[30, 50], [170, 50]].map(([x, y]) => `<rect x="${x - 3}" y="${y}" width="6" height="50" fill="#6c757d"/><rect x="${x - 14}" y="${y - 12}" width="28" height="14" rx="3" fill="#343a40"/><circle cx="${x - 6}" cy="${y - 5}" r="3" fill="#fff8b0"/><circle cx="${x + 6}" cy="${y - 5}" r="3" fill="#fff8b0"/>`).join("")}
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${28 + i * 13}" cy="${96 - Math.sin(i / 11 * Math.PI) * 18}" r="4" fill="${["#ffd23f", "#fff", "#3a86ff"][i % 3]}"/>`).join("")}`,
  airport: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <rect x="14" y="120" width="172" height="64" rx="6" fill="#dfe6f5"/><rect x="14" y="120" width="172" height="26" fill="#9ad7ff"/>
    <rect x="140" y="50" width="22" height="72" fill="#c5cbe0"/><path d="M128 36 h46 l-6 20 h-34 Z" fill="#4361ee"/><rect x="134" y="40" width="34" height="10" fill="#9ad7ff"/>
    <g transform="translate(70 70) rotate(-15)"><ellipse rx="56" ry="10" fill="#fff" stroke="#c5cbe0" stroke-width="2"/><path d="M-12 0 L10 -34 L22 -34 L12 0 Z" fill="#4361ee"/>
      <path d="M-12 2 L10 30 L22 30 L12 2 Z" fill="#3a56d4"/><path d="M-50 -2 L-58 -24 L-46 -24 L-36 -2 Z" fill="#4361ee"/></g>
    <rect x="86" y="154" width="28" height="30" rx="3" fill="#4361ee"/>`,
  library: `<ellipse cx="100" cy="186" rx="88" ry="12" fill="#000" opacity=".15"/>
    <path d="M14 70 L100 22 L186 70 Z" fill="#8d5a3b"/><rect x="20" y="70" width="160" height="12" fill="#a0693f"/>
    <rect x="20" y="82" width="160" height="92" fill="#fbf1e3"/>
    ${[34, 66, 120, 152].map(x => `<rect x="${x}" y="84" width="14" height="88" rx="3" fill="#fff" stroke="#e0cdb0" stroke-width="2"/>`).join("")}
    <rect x="84" y="118" width="32" height="56" rx="4" fill="#8d5a3b"/>
    <rect x="12" y="172" width="176" height="12" rx="3" fill="#a0693f"/>
    <g transform="translate(100 50)"><path d="M-18 -8 Q-9 -12 0 -6 Q9 -12 18 -8 L18 10 Q9 6 0 12 Q-9 6 -18 10 Z" fill="#fff"/><line x1="0" y1="-6" x2="0" y2="12" stroke="#8d5a3b" stroke-width="2"/></g>`,
};

function buildingSVG(scene) {
  const c = CUSTOM[scene];
  if (c) return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="cb-${esc(scene)}"><rect x="20" y="20" width="160" height="160" rx="34"/></clipPath></defs>
    <ellipse cx="100" cy="188" rx="80" ry="10" fill="#000" opacity=".15"/>
    <image href="${esc(c.img)}" x="20" y="20" width="160" height="160" preserveAspectRatio="xMidYMid slice" clip-path="url(#cb-${esc(scene)})"/>
    <rect x="20" y="20" width="160" height="160" rx="34" fill="none" stroke="#fff" stroke-width="10"/></svg>`;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${BUILDINGS[scene] || BUILDINGS.house}</svg>`;
}
