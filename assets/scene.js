/* ผังร้านจริง 44 โต๊ะ ใช้กับผังจองโต๊ะ (พิกัดบนผัง 1254 x 1254) */
window.FLOOR = (() => {
const tables = [];
const add = (pre, a) => a.forEach(([x, y], i) => tables.push({ id: pre + (i + 1), zone: pre, x, y, r: pre === "VIP" ? 50 : 36 }));
add("T", [[1103,995],[1103,905],[1103,812],[1103,722],[1103,628],[1103,535],[1103,442],[1103,348],[1103,254],[824,250],[562,251],[430,251],[430,343],[562,344],[122,1139],[122,1048],[122,961],[122,345],[122,252],[295,1047],[403,1047],[295,1139],[403,1139]]);
add("D", [[376,438],[472,495],[535,580],[550,682],[526,782],[466,851],[377,905],[226,470],[226,568],[226,665],[226,763],[226,858]]);
add("B", [[827,371],[827,472],[827,573],[827,674],[827,775],[827,871],[827,963]]);
add("VIP", [[562,1119],[687,1119]]);

const plan = `<rect x="52" y="92" width="1136" height="1106" rx="18" style="fill:var(--floor)"/>
<g style="fill:var(--zone)"><rect x="103" y="116" width="330" height="70" rx="10"/><rect x="822" y="116" width="330" height="70" rx="10"/><rect x="577" y="116" width="100" height="70" rx="10"/><rect x="170" y="396" width="112" height="524" rx="14"/><rect x="762" y="311" width="130" height="714" rx="14"/><path d="M312 375A299 299 0 0 1 312 973Z"/></g>
<path d="M312 495A182 182 0 0 1 312 859Z" fill="#b5182a"/><path d="M312 545A132 132 0 0 1 312 809M312 595A82 82 0 0 1 312 759" fill="none" stroke="#fff5e9" stroke-opacity=".35" stroke-width="3"/>
<path d="M912 1198H70a18 18 0 0 1-18-18V110a18 18 0 0 1 18-18H1170a18 18 0 0 1 18 18V1180a18 18 0 0 1-18 18H1120" fill="none" style="stroke:var(--fg)" stroke-width="7" stroke-linecap="round"/>
<path d="M934 1198H1098" stroke="#b5182a" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 20"/>
<g style="fill:var(--soft)" font-family="Anuphan" font-weight="500" font-size="31" text-anchor="middle"><text x="268" y="162">บาร์</text><text x="987" y="162">บาร์</text><text x="627" y="159" font-size="23">ห้องน้ำ</text><text x="1016" y="1166">ทางเข้า</text><text x="368" y="688" fill="#fff5e9" style="fill:#fff5e9" font-weight="700">DJ</text></g>`;

return { tables, plan };
})();
