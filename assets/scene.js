/* ผังร้านจริง 44 โต๊ะ ใช้วาดทั้งภาพสามมิติหน้าแรกและผังจองโต๊ะ (พิกัดบนผัง 1254 x 1254) */
window.FLOOR = (() => {
const tables = [];
const add = (pre, a) => a.forEach(([x, y], i) => tables.push({ id: pre + (i + 1), zone: pre, x, y, r: pre === "VIP" ? 50 : 36 }));
add("T", [[1103,995],[1103,905],[1103,812],[1103,722],[1103,628],[1103,535],[1103,442],[1103,348],[1103,254],[824,250],[562,251],[430,251],[430,343],[562,344],[122,1139],[122,1048],[122,961],[122,345],[122,252],[295,1047],[403,1047],[295,1139],[403,1139]]);
add("D", [[376,438],[472,495],[535,580],[550,682],[526,782],[466,851],[377,905],[226,470],[226,568],[226,665],[226,763],[226,858]]);
add("B", [[827,371],[827,472],[827,573],[827,674],[827,775],[827,871],[827,963]]);
add("VIP", [[562,1119],[687,1119]]);

const plan = `<rect x="52" y="97" width="1136" height="1096" rx="26" fill="#1d0c11" stroke="#6d3a3c" stroke-width="3"/>
<g fill="#35131b" stroke="#8b4a48" stroke-width="2.5"><rect x="103" y="116" width="330" height="70" rx="14"/><rect x="822" y="116" width="330" height="70" rx="14"/><rect x="577" y="116" width="100" height="70" rx="14"/><rect x="170" y="408" width="112" height="507" rx="14"/><rect x="762" y="311" width="130" height="708" rx="14"/><path d="M312 375A299 299 0 0 1 312 973Z"/><rect x="858" y="1080" width="317" height="84" rx="14" stroke-dasharray="10 8"/></g>
<path d="M312 495A182 182 0 0 1 312 859Z" fill="#c8402f"/><g fill="none" stroke="#ffb08a" stroke-width="2.5" opacity=".7"><path d="M312 540A137 137 0 0 1 312 814"/><path d="M312 588A89 89 0 0 1 312 766"/></g>
<g fill="#f3d6a4" font-family="Anuphan" font-weight="600" font-size="32" text-anchor="middle"><text x="268" y="162">บาร์</text><text x="987" y="162">บาร์</text><text x="627" y="160" font-size="24">ห้องน้ำ</text><text x="1016" y="1133">ทางเข้า</text><text x="368" y="689" fill="#fff" font-size="36">DJ</text></g>`;

// ฉายภาพไอโซเมตริก
const P = (x, y, z = 0) => [(x - y) * .866, (x + y) * .5 - z];
const pts = a => a.map(p => P(...p).map(n => n.toFixed(1)).join()).join(" ");
const poly = (a, f, o = "") => `<polygon points="${pts(a)}" fill="${f}" ${o}/>`;
const box = (x, y, w, d, z, h, top, left, right) =>
  poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], left) +
  poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right) +
  poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top);
const arc = (r, z) => Array.from({ length: 33 }, (_, i) => { const a = (-90 + i * 180 / 32) * Math.PI / 180; return [312 + r * Math.cos(a), 675 + r * Math.sin(a), z]; });
const half = (r, z, h, top, side) => {
  const a = arc(r, z), b = arc(r, z + h); let s = "";
  for (let i = 0; i < 32; i++) s += poly([a[i], a[i + 1], b[i + 1], b[i]], side, `stroke="${side}"`);
  return s + poly([[312, 675 + r, z], [312, 675 - r, z], [312, 675 - r, z + h], [312, 675 + r, z + h]], side) + poly(b, top);
};
const lift = t => t.zone === "D" || t.zone === "B" ? 34 : 0;
const table = t => {
  const z = lift(t), [cx, cy] = P(t.x, t.y, z), h = 46, rx = t.r * 1.12, ry = t.r * .65;
  return `<g class="tb" data-id="${t.id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.75}" ry="${ry * 1.75}" fill="url(#pool)"/><path d="M${cx - rx} ${cy - h}v${h - 8}a${rx} ${ry} 0 0 0 ${2 * rx} 0v${8 - h}Z" fill="url(#drum)"/><ellipse class="tp" cx="${cx}" cy="${cy - h}" rx="${rx}" ry="${ry}"/><ellipse cx="${cx}" cy="${cy - h - 5}" rx="9" ry="5" fill="#fff6df"/><path d="M${cx - 5} ${cy - h - 5}v-15q5-8 10 0v15Z" fill="#ffd58c"/><text x="${cx}" y="${cy - h - 34}">${t.id}</text></g>`;
};
function scene() {
  const W = 1254, H = 330, floor = [[0, 0], [W, 0], [W, W], [0, W]], [dx, dy] = P(400, 675, 0);
  const wallText = (x, y, z, s, m, size, o) => { const p = P(x, y, z); return `<text transform="matrix(${m} ${p[0]} ${p[1]})" font-size="${size}" font-weight="700" letter-spacing="-4" ${o}>${s}</text>`; };
  const beam = (to, r, c, i) => { const s = P(60, 675, 560), e = P(...to); return `<polygon class="beam b${i}" points="${s[0] - 8},${s[1]} ${s[0] + 8},${s[1]} ${e[0] + r},${e[1]} ${e[0] - r},${e[1]}" fill="url(#${c})"/><ellipse class="beam b${i}" cx="${e[0]}" cy="${e[1]}" rx="${r * 1.3}" ry="${r * .65}" fill="url(#pool)" fill-opacity=".6"/>`; };
  let g = "", s = `<defs>
<radialGradient id="fl" gradientUnits="userSpaceOnUse" cx="${dx}" cy="${dy}" r="1000" gradientTransform="translate(0 ${dy * .4}) scale(1 .6)"><stop stop-color="#d9452f"/><stop offset=".35" stop-color="#8f2430"/><stop offset=".75" stop-color="#481520"/><stop offset="1" stop-color="#2c0e16"/></radialGradient>
<linearGradient id="wl" x1="0" x2="1"><stop stop-color="#32101a"/><stop offset=".55" stop-color="#8a2430"/><stop offset="1" stop-color="#5a1824"/></linearGradient>
<linearGradient id="wr" x1="0" x2="1"><stop stop-color="#48141f"/><stop offset="1" stop-color="#260c14"/></linearGradient>
<radialGradient id="pool"><stop stop-color="#ffc27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></radialGradient>
<linearGradient id="drum" x1="0" x2="1"><stop stop-color="#6a2a2c"/><stop offset=".5" stop-color="#3a141b"/><stop offset="1" stop-color="#1d0a0f"/></linearGradient>
<linearGradient id="b1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd9a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffb06a" stop-opacity=".04"/></linearGradient>
<linearGradient id="b2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff7a5c" stop-opacity=".5"/><stop offset="1" stop-color="#ff7a5c" stop-opacity=".04"/></linearGradient></defs>`;
  // พื้นและผนัง
  s += poly([[0, W, 0], [W, W, 0], [W, W, -46], [0, W, -46]], "#1c090e") + poly([[W, 0, 0], [W, W, 0], [W, W, -46], [W, 0, -46]], "#12060a") + poly(floor, "url(#fl)");
  for (let i = 1; i < 12; i++) { const k = i * W / 12; for (const [a, b] of [[[k, 0], [k, W]], [[0, k], [W, k]]]) { const p = P(...a), q = P(...b); s += `<path d="M${p}L${q}" stroke="#fff" stroke-opacity=".05" stroke-width="2"/>`; } }
  s += poly([[0, 0, 0], [0, W, 0], [0, W, H], [0, 0, H]], "url(#wl)") + poly([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]], "url(#wr)");
  for (let i = 1; i < 14; i++) { const k = i * W / 14; for (const a of [[0, k], [k, 0]]) { const p = P(...a), q = P(...a, H); s += `<path d="M${p}L${q}" stroke="#000" stroke-opacity=".16" stroke-width="3"/>`; } }
  s += `<path d="M${P(0, W, H)}L${P(0, 0, H)}L${P(W, 0, H)}" fill="none" stroke="#ffcf92" stroke-width="7" stroke-linejoin="round"/>`;
  s += wallText(0, 1010, 118, "SLAY.", ".866 -.5 0 1", 218, 'fill="#ffe7c2"') + wallText(420, 0, 205, "ROIET", ".866 .5 0 1", 118, 'fill="none" stroke="#ffcf92" stroke-width="3"');
  // บาร์
  s += box(103, 60, 330, 78, 0, 84, "#f0c98f", "#7a2a2c", "#481720") + box(822, 60, 330, 78, 0, 84, "#f0c98f", "#7a2a2c", "#481720");
  // ยกพื้นและบูธดีเจ แล้ววางโต๊ะจากหลังมาหน้า
  s += box(170, 408, 112, 507, 0, 34, "#6d1e2a", "#ff8a5f", "#8b2a2f") + half(299, 0, 34, "#7d2230", "#ff8a5f");
  const near = t => t.zone === "D" && +t.id.slice(1) > 7;
  s += tables.filter(near).sort((a, b) => a.x + a.y - b.x - b.y).map(table).join("");
  s += half(176, 34, 74, "#2a0d14", "#e0553c") + half(120, 108, 6, "#ffb98a", "#ffb98a") + half(84, 114, 6, "#3a121b", "#3a121b");
  const rest = tables.filter(t => !near(t)).map(t => [t.x + t.y, table(t), t]);
  const back = rest.filter(([, , t]) => t.zone !== "B" && t.x < 760 || t.id === "T10"), front = rest.filter(r => !back.includes(r));
  const draw = a => a.sort((p, q) => p[0] - q[0]).map(p => p[1]).join("");
  s += beam([700, 330], 150, "b1", 1) + beam([690, 700], 190, "b2", 2) + beam([600, 1010], 160, "b1", 3);
  s += draw(back) + box(762, 311, 130, 708, 0, 34, "#6d1e2a", "#ff8a5f", "#8b2a2f") + draw(front);
  return s;
}
return { tables, plan, scene };
})();
