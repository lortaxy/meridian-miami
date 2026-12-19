// Illustrated villa scenes used as a fallback when a photo slot is empty or fails to load.
const P = [
  ['#f3c79b', '#3d4b66', '#ffd9a0', '#efe8dc', '#ffcf8a', '#5fa3a8'],
  ['#bcd8e4', '#f3ece0', '#fff4d6', '#f7f3ec', '#9cc3cf', '#4fb0b8'],
  ['#1b2434', '#6e5a66', '#e8b07a', '#d9d2c6', '#ffc46b', '#2f6f80'],
  ['#e6cdab', '#93aebd', '#fff0c8', '#ece4d6', '#ffd9a0', '#56a9b0'],
]
const palm = (x, s) =>
  `<path d="M${x} 345 Q${x + 12 * s} 260 ${x + 4 * s} 170" stroke="#2a2218" stroke-width="5" fill="none"/>` +
  `<path d="M${x + 4 * s} 170q-62-34-96 8M${x + 4 * s} 170q62-34 96 8M${x + 4 * s} 170q-44-58-76-36M${x + 4 * s} 170q44-58 76-36M${x + 4 * s} 170q-6-52-2-62" stroke="#2e4a30" stroke-width="6" fill="none" stroke-linecap="round"/>`

export const scene = (k, id) => {
  const c = P[k % 4], o = (k * 37) % 90, f = k % 2 ? 160 : 0
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>
<linearGradient id="w${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[5]}"/><stop offset="1" stop-color="#1d4b57"/></linearGradient>
<radialGradient id="g${id}"><stop offset="0" stop-color="${c[2]}" stop-opacity=".95"/><stop offset="1" stop-color="${c[2]}" stop-opacity="0"/></radialGradient></defs>
<rect width="800" height="500" fill="url(#s${id})"/><circle cx="${580 - f}" cy="250" r="230" fill="url(#g${id})"/><rect y="322" width="800" height="180" fill="#26302a"/>
${palm(60 + f / 2, 1)}${palm(730 - f / 3, -1)}
<rect x="${110 + o}" y="262" width="450" height="70" fill="${c[3]}"/><rect x="${190 + o}" y="212" width="240" height="50" fill="${c[3]}"/>
<rect x="${90 + o}" y="200" width="540" height="12" fill="#1a1917"/><rect x="${205 + o}" y="222" width="140" height="34" fill="${c[4]}" opacity=".92"/>
<rect x="${130 + o}" y="276" width="320" height="56" fill="${c[4]}" opacity=".92"/>
<path d="M${210 + o} 276v56M${290 + o} 276v56M${370 + o} 276v56" stroke="${c[3]}" stroke-width="3"/>
<rect x="40" y="332" width="720" height="20" fill="#d3c6ad"/><rect x="40" y="352" width="720" height="110" fill="url(#w${id})"/>
<rect x="${130 + o}" y="362" width="320" height="12" fill="${c[4]}" opacity=".4"/><rect x="${130 + o}" y="384" width="220" height="6" fill="${c[3]}" opacity=".25"/></svg>`
}
