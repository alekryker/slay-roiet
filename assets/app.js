{
const S = window.SHOP, B = S.booking, $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const icon = c => { const i = el("i", c); i.setAttribute("aria-hidden", "true"); return i; };

// ข้อความและลิงก์จาก config
document.querySelectorAll("[data-t]").forEach(e => e.textContent = S[e.dataset.t]);
document.querySelectorAll("[data-l]").forEach(e => { const u = S[e.dataset.l]; if (!u) { e.hidden = true; return; } e.href = u; e.target = "_blank"; e.rel = "noopener"; });
if (S.phone) { const c = $("call"); c.href = "tel:" + S.phone.replace(/[^\d+]/g, ""); c.textContent = "โทร " + S.phone; c.hidden = false; }
for (const [h, t] of [["booking", "Reservations."], ["menu", "Menu."], ["member", "Members."], ["gallery", "Gallery."], ["contact", "Find us."], ["events", "Events."]]) {
  const a = el("a", "", t); a.href = "#" + h; a.append(icon("fi-rr-arrow-up-right")); $("homeLinks").append(a);
}

// เปลี่ยนหน้า
const pages = { home: "SLAY ROIET ร้านเที่ยวกลางคืนร้อยเอ็ด", events: "กิจกรรม", menu: "เมนู", booking: "จองโต๊ะ", member: "สมาชิก", gallery: "แกลเลอรี", contact: "ติดต่อ" };
const nav = $("nav"), toggle = $("navToggle");
const menu = o => { nav.classList.toggle("open", o); toggle.setAttribute("aria-expanded", o); toggle.firstElementChild.className = o ? "fi-rr-cross" : "fi-rr-menu-burger"; };
function show() {
  let p = location.hash.slice(1); if (!Object.hasOwn(pages, p)) p = "home";
  for (const id in pages) $(id).classList.toggle("active", id === p);
  document.querySelectorAll("nav a,.mobile-nav a").forEach(a => { const on = a.hash === "#" + p; a.classList.toggle("active", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  document.title = p === "home" ? pages.home : pages[p] + " | SLAY ROIET";
  menu(false); scrollTo(0, 0);
}
addEventListener("hashchange", show);
toggle.onclick = () => menu(!nav.classList.contains("open"));
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); toggle.focus(); } });

// รูปจากโฟลเดอร์ photos/ (photos.js สร้างรายชื่อให้ตอนขึ้น GitHub Pages)
const shots = g => (window.PHOTOS || []).filter(p => p.startsWith(`/photos/${g}/`) && /\.(jpe?g|png|webp|avif|gif)$/i.test(p)).map(p => p.slice(1).split("/").map(encodeURIComponent).join("/"));
function gallery(id, list, alt, msg) {
  const box = $(id);
  if (!list.length) {
    const e = el("div", "empty", null), a = el("a", "btn secondary", "ดูใน Instagram"); e.append(el("span", "", msg));
    a.href = S.instagram; a.target = "_blank"; a.rel = "noopener"; a.prepend(icon("fi-brands-instagram")); if (S.instagram) e.append(a); box.append(e); return;
  }
  list.forEach((src, i) => {
    const b = el("button", "shot"), im = el("img"); b.type = "button"; im.loading = "lazy"; im.src = src; im.alt = `${alt} ${i + 1}`; b.append(im);
    b.onclick = () => { $("lightboxImg").src = src; $("lightboxImg").alt = im.alt; $("photoDialog").showModal(); }; box.append(b);
  });
}
const ev = shots("events").reverse(), hero = shots("hero")[0];
gallery("homeEvents", ev.slice(0, 3), "โปสเตอร์กิจกรรม", "ประกาศงานล่าสุดอยู่ใน Instagram");
gallery("eventsGrid", ev, "โปสเตอร์กิจกรรม", "ประกาศงานล่าสุดอยู่ใน Instagram");
gallery("menuGrid", shots("menu"), "เมนูหน้า", "เมนูบนเว็บกำลังจะมา ระหว่างนี้ถามร้านได้ทาง LINE หรือ Instagram");
gallery("galleryGrid", shots("gallery"), "บรรยากาศร้าน", "ดูบรรยากาศล่าสุดได้ใน Instagram");
if (hero) { $("heroPhoto").src = hero; $("heroPhoto").hidden = false; $("hero").classList.add("has-photo"); }
$("closePhoto").onclick = () => $("photoDialog").close();
$("photoDialog").onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };

// ตำแหน่งโต๊ะ วัดจากผังขนาด 1254 x 1254
const T = [];
const add = (pre, a) => a.forEach(([x, y], i) => T.push({ id: pre + (i + 1), x, y, vip: pre === "VIP" }));
add("T", [[1103,995],[1103,905],[1103,812],[1103,722],[1103,628],[1103,535],[1103,442],[1103,348],[1103,254],[824,250],[562,251],[430,251],[430,343],[562,344],[122,1139],[122,1048],[122,961],[122,345],[122,252],[295,1047],[403,1047],[295,1139],[403,1139]]);
add("D", [[376,438],[472,495],[535,580],[550,682],[526,782],[466,851],[377,905],[226,470],[226,568],[226,665],[226,763],[226,858]]);
add("B", [[827,371],[827,472],[827,573],[827,674],[827,775],[827,871],[827,963]]);
add("VIP", [[562,1119],[687,1119]]);

// ภาพหน้าแรก: บูธดีเจและโต๊ะจากผังจริง
$("heroArt").innerHTML = `<defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#4a3c28"/><stop offset="1" stop-color="#1c1813"/></linearGradient></defs><path d="M130 40A310 310 0 0 1 130 660Z" fill="url(#g)" stroke="#dfc59b" stroke-width="3"/><path d="M130 165A185 185 0 0 1 130 535Z" fill="#10100f" stroke="#dfc59b" stroke-width="3"/>`
  + [65, 95, 125, 150].map(r => `<path d="M130 ${350 - r}A${r} ${r} 0 0 1 130 ${350 + r}" fill="none" stroke="#dfc59b" stroke-opacity=".35" stroke-width="2"/>`).join("")
  + [-72, -48, -24, 0, 24, 48, 72].map((d, i) => { const a = d * Math.PI / 180, x = 130 + 247 * Math.cos(a), y = 350 + 247 * Math.sin(a), on = i === 2; return `<circle cx="${x + 5}" cy="${y + 7}" r="36" fill="#0b0a09" opacity=".6"/><circle cx="${x}" cy="${y}" r="36" fill="${on ? "#dfc59b" : "#2b241a"}" stroke="#dfc59b" stroke-width="3"/>`; }).join("")
  + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="560" cy="${100 + i * 100}" r="34" fill="#171614" stroke="#dfc59b" stroke-opacity=".6" stroke-width="2.5"/>`).join("");

// วันที่ตามเวลาไทย
const bkk = () => new Date(Date.now() + 7 * 36e5), iso = d => d.toISOString().slice(0, 10);
const plus = (s, n) => { const d = new Date(s + "T00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const firstNight = () => { const d = bkk(); return plus(iso(d), d.toISOString().slice(11, 16) >= B.closeAt ? 1 : 0); };
const lastNight = () => plus(iso(bkk()), B.daysAhead);
const thaiDate = s => new Intl.DateTimeFormat("th-TH", { dateStyle: "full", timeZone: "UTC" }).format(new Date(s + "T00:00Z"));
const date = $("bookingDate"); date.min = date.value = firstNight(); date.max = lastNight();
for (let i = 1; i <= B.maxPeople; i++) $("people").add(new Option(i + " คน", i, i === B.maxPeople, i === B.maxPeople));

let picked = null; const btns = [];
function pick(id) { picked = id; $("bookingErr").textContent = ""; $("done").hidden = true; paint(); }
for (const t of T) {
  const off = B.closedTables.includes(t.id);
  const a = el("button", "table-hit" + (t.vip ? " vip" : ""), t.id), b = el("button", "", t.id);
  a.style.left = t.x / 12.54 + "%"; a.style.top = t.y / 12.54 + "%";
  a.setAttribute("aria-label", "โต๊ะ " + t.id + (off ? " ไม่เปิดจอง" : ""));
  for (const x of [a, b]) { x.type = "button"; x.disabled = off; x.onclick = () => pick(t.id); btns.push([x, t.id]); }
  $("mapHits").append(a); $("tableList").append(b);
}
function paint() {
  for (const [x, id] of btns) { x.classList.toggle("is-selected", id === picked); x.setAttribute("aria-pressed", id === picked); }
  $("selectedTable").textContent = picked || "แตะโต๊ะบนผัง"; $("selectedTable").classList.toggle("none", !picked);
  const d = new Date((date.value || firstNight()) + "T00:00Z").getUTCDay();
  $("bookingPolicy").textContent = `สูงสุด ${B.maxPeople} คนต่อโต๊ะ มารับโต๊ะก่อน ${d === 5 || d === 6 ? B.holdUntilFriSat : B.holdUntil} น. ปิดรับจอง ${B.closeAt} น. ของคืนนั้น`;
}
date.oninput = () => { $("done").hidden = true; paint(); };
let zoom = 1;
const setZoom = n => { const m = $("mapScroll"), cx = (m.scrollLeft + m.clientWidth / 2) / zoom, cy = (m.scrollTop + m.clientHeight / 2) / zoom; zoom = Math.max(1, Math.min(2.5, n)); $("mapStage").style.width = zoom * 100 + "%"; m.scrollLeft = cx * zoom - m.clientWidth / 2; m.scrollTop = cy * zoom - m.clientHeight / 2; $("zoomOut").disabled = zoom === 1; $("zoomIn").disabled = zoom === 2.5; };
$("zoomOut").onclick = () => setZoom(zoom - .5); $("zoomIn").onclick = () => setZoom(zoom + .5); setZoom(1);

// คำขอจอง เก็บในเครื่องลูกค้าเฉพาะโต๊ะ วัน และจำนวนคน
const KEY = "slay-requests"; let mine = [];
try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) mine = v; } catch {}
function saveMine() { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch {} listMine(); }
function listMine() {
  const box = $("myBookings"), up = mine.filter(b => b.date >= plus(iso(bkk()), -1)); box.replaceChildren();
  if (!up.length) { const e = el("div", "empty"), a = el("a", "btn secondary", "เลือกโต๊ะ"); a.href = "#booking"; e.append(el("span", "", "ยังไม่มีคำขอจอง"), a); box.append(e); return; }
  for (const b of up) { const r = el("div", "item"), x = el("button", "btn secondary small", "ลบ"); r.append(el("span", "", `โต๊ะ ${b.id} ${thaiDate(b.date)} ${b.people} คน`), x); x.setAttribute("aria-label", `ลบรายการโต๊ะ ${b.id} ออกจากเครื่องนี้`); x.onclick = () => { mine = mine.filter(m => m !== b); saveMine(); }; box.append(r); }
}
async function copy() {
  let ok = false; try { await navigator.clipboard.writeText($("msg").textContent); ok = true; } catch {}
  $("doneText").textContent = "กดส่งข้อความในแชต LINE ของร้าน โต๊ะเป็นของคุณเมื่อร้านตอบยืนยัน " + (ok ? "ถ้า LINE ไม่ขึ้นข้อความ วางได้เลยเพราะคัดลอกไว้แล้ว" : "ถ้า LINE ไม่ขึ้นข้อความ ให้คัดลอกข้อความด้านล่างไปวาง");
}
$("copyAgain").onclick = copy;
const form = $("bookingForm");
form.oninput = e => { e.target.removeAttribute("aria-invalid"); $("bookingErr").textContent = ""; $("done").hidden = true; };
form.onsubmit = async e => {
  e.preventDefault();
  const name = $("bName").value.trim(), tel = $("bTel").value.trim(), n = $("people").value, d = date.value;
  const bad = !picked ? ["mapScroll", "เลือกโต๊ะบนผังก่อน"]
    : !d || d < firstNight() || d > lastNight() ? ["bookingDate", `เลือกคืนระหว่าง ${thaiDate(firstNight())} ถึง ${thaiDate(lastNight())}`]
    : !name ? ["bName", "ใส่ชื่อผู้จอง"]
    : !/^\+?\d{9,12}$/.test(tel.replace(/[\s()-]/g, "")) ? ["bTel", "ใส่เบอร์โทรให้ครบ เช่น 081 234 5678"]
    : !$("ageCheck").checked ? ["ageCheck", "ยืนยันว่าทุกคนอายุ 20 ปีขึ้นไป"] : null;
  if (bad) { $("bookingErr").textContent = bad[1]; const f = $(bad[0]); if (bad[0] === "mapScroll") f.scrollIntoView({ block: "center" }); else { f.setAttribute("aria-invalid", "true"); f.focus(); } return; }
  $("msg").textContent = `ขอจองโต๊ะ SLAY ROIET\nโต๊ะ: ${picked}\nคืนวันที่: ${thaiDate(d)}\nจำนวน: ${n} คน\nชื่อ: ${name}\nโทร: ${tel}\nทุกคนอายุ 20 ปีขึ้นไป`;
  if (!mine.some(b => b.id === picked && b.date === d)) mine.push({ id: picked, date: d, people: n });
  else mine = mine.map(b => b.id === picked && b.date === d ? { ...b, people: n } : b);
  const url = `https://line.me/R/oaMessage/${encodeURIComponent(S.lineId)}/?${encodeURIComponent($("msg").textContent)}`;
  $("sendLine").href = url;
  const copied = copy(); // เริ่มคัดลอกก่อนเปิด LINE และเปิดทันทีในจังหวะที่กด ไม่ให้เบราว์เซอร์บล็อก
  window.open(url, "_blank", "noopener");
  saveMine(); await copied; $("done").hidden = false; $("done").focus();
};

if (S.rewards.show) { $("rewards").hidden = false; for (const r of S.rewards.items) { const i = el("div", "item"); i.append(el("span", "", r.name), el("span", "gold", `ใช้ยอด ${r.amount.toLocaleString("th-TH")} บาท`)); $("rewardList").append(i); } }
paint(); listMine(); show();

// ยืนยันอายุ จำไว้จนปิดแท็บ
const gate = $("gate"); let passed = false; try { passed = sessionStorage.getItem("slay-20") === "1"; } catch {}
if (!passed) { gate.showModal(); document.body.style.overflow = "hidden"; }
gate.addEventListener("cancel", e => e.preventDefault());
gate.addEventListener("close", () => { if (!passed) gate.showModal(); });
$("gateYes").onclick = () => { passed = true; try { sessionStorage.setItem("slay-20", "1"); } catch {} document.body.style.overflow = ""; gate.close(); };
$("gateNo").onclick = () => { $("gateAsk").hidden = true; $("gateStop").hidden = false; $("gateStop").focus(); };
$("gateBack").onclick = () => { $("gateStop").hidden = true; $("gateAsk").hidden = false; $("gateYes").focus(); };
}
