{
const S = window.SHOP, B = S.booking, F = window.FLOOR, $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const icon = c => { const i = el("i", c); i.setAttribute("aria-hidden", "true"); return i; };

$("plan").innerHTML = F.plan;

// ข้อความและลิงก์จาก config
document.querySelectorAll("[data-t]").forEach(e => e.textContent = S[e.dataset.t]);
document.querySelectorAll("[data-l]").forEach(e => { const u = S[e.dataset.l]; if (!u) { e.hidden = true; return; } e.href = u; e.target = "_blank"; e.rel = "noopener"; });
if (S.phone) { const c = $("call"); c.href = "tel:" + S.phone.replace(/[^\d+]/g, ""); c.textContent = "โทร " + S.phone; c.hidden = false; }

// โหมดมืดและสว่าง จำไว้ในเครื่อง
const root = document.documentElement;
const themed = () => {
  const lit = root.dataset.theme === "light"; $("theme").firstElementChild.className = lit ? "i-moon" : "i-sun";
  $("theme").setAttribute("aria-label", lit ? "เปลี่ยนเป็นโหมดมืด" : "เปลี่ยนเป็นโหมดสว่าง"); document.querySelector("meta[name=theme-color]").content = lit ? "#e7e1d0" : "#0f0b0c";
};
$("theme").onclick = () => { const lit = root.dataset.theme !== "light"; if (lit) root.dataset.theme = "light"; else delete root.dataset.theme; try { localStorage.setItem("slay-theme", lit ? "light" : "dark"); } catch {} themed(); };
themed();

// รูปจากโฟลเดอร์ photos/ ส่วนไหนยังไม่มีรูปจะซ่อนไว้
const shots = g => (window.PHOTOS || []).filter(p => p.startsWith(`/photos/${g}/`) && /\.(jpe?g|png|webp|avif|gif)$/i.test(p)).map(p => p.slice(1).split("/").map(encodeURIComponent).join("/"));
for (const [g, alt] of [["events", "โปสเตอร์กิจกรรม"], ["menu", "เมนูหน้า"], ["gallery", "บรรยากาศร้าน"]]) {
  const list = g === "events" ? shots(g).reverse() : shots(g);
  if (!list.length) { document.querySelectorAll(`[data-photo=${g}]`).forEach(e => e.hidden = true); continue; }
  list.forEach((src, i) => {
    const b = el("button", "shot"), im = el("img"); b.type = "button"; im.loading = "lazy"; im.src = src; im.alt = `${alt} ${i + 1}`; b.append(im);
    b.onclick = () => { $("lightboxImg").src = src; $("lightboxImg").alt = im.alt; $("photoDialog").showModal(); }; $(g + "Grid").append(b);
  });
}
const hero = shots("hero")[0];
if (hero) { $("heroPhoto").src = hero; $("heroPhoto").hidden = false; $("home").classList.add("has-photo"); }
$("closePhoto").onclick = () => $("photoDialog").close();
$("photoDialog").onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };

// เมนู ถ้าเปิดโปรโมชั่นจะเป็นแท็บแรก
const tabs = S.promo?.show ? [S.promo, ...S.menu] : S.menu;
const promos = p => {
  const d = el("div", "promo"), h = el("h3", "", "Promotion "), ul = el("ul"); h.append(el("b", "", p.time)); d.append(h, ul);
  for (const i of p.items) {
    const li = el("li"), t = el("div", "deal"), v = el("div", "pack"), im = el("img"); im.src = `assets/menu/${i.img}.webp`; im.alt = ""; im.decoding = "sync";
    t.append(el("strong", "", i.name), el("span", "", i.deal), el("b", "", i.price.toLocaleString("en-US") + ".-")); v.append(im); li.append(t, v); ul.append(li);
  }
  return d;
};
const openTab = i => {
  [...$("tabs").children].forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
  $("menuList").setAttribute("aria-labelledby", "tab" + i);
  if (tabs[i].items) return $("menuList").replaceChildren(promos(tabs[i]));
  $("menuList").replaceChildren(...tabs[i].groups.map(g => {
    const pics = g.items.some(i => i[2]), d = el("div", pics ? "group shelf" : "group"), ul = el("ul"); d.append(el("h3", "", g.name), ul);
    const n = g.items.length; d.style.setProperty("--n", n); d.style.setProperty("--c", n <= 4 ? n : n % 4 === 0 ? 4 : 3);
    for (const [n, p, img, out] of g.items) {
      const li = el("li", out ? "out" : "");
      if (pics) {
        const box = el("div", "pic");
        if (img) { const im = el("img"); im.src = `assets/menu/${img}.webp`; im.alt = ""; im.decoding = "sync"; box.append(im); } else box.append(icon(/เหยือก/.test(n) ? "i-jug" : "i-bottle"));
        li.append(box);
      }
      li.append(el("span", "", n.replace(/ (\d+) (ml|L)$/, " $1\u00a0$2")), el("b", "", out || p.toLocaleString("en-US"))); ul.append(li);
    }
    return d;
  }));
};
tabs.forEach((m, i) => { const b = el("button", "", m.tab); b.type = "button"; b.id = "tab" + i; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "menuList"); b.onclick = () => openTab(i); $("tabs").append(b); });
$("tabs").onkeydown = e => { const n = tabs.length, i = [...$("tabs").children].indexOf(e.target), k = { ArrowRight: i + 1, ArrowLeft: i - 1 }[e.key]; if (k == null) return; openTab((k + n) % n); $("tabs").children[(k + n) % n].focus(); };
openTab(0);
// โหลดรูปขวดแท็บอื่นรอไว้ กดแล้วขึ้นทันที
addEventListener("load", () => { for (const m of tabs) for (const g of m.groups || []) for (const i of g.items) if (i[2]) new Image().src = `assets/menu/${i[2]}.webp`; });

// วันที่ตามเวลาไทย
const bkk = () => new Date(Date.now() + 7 * 36e5), iso = d => d.toISOString().slice(0, 10), hm = () => bkk().toISOString().slice(11, 16);
const plus = (s, n) => { const d = new Date(s + "T00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const firstNight = () => plus(iso(bkk()), hm() >= B.closeAt ? 1 : 0), lastNight = () => plus(iso(bkk()), B.daysAhead);
const fmt = (s, o) => new Intl.DateTimeFormat("th-TH", { ...o, timeZone: "UTC" }).format(new Date(s + "T00:00Z"));
const thaiDate = s => fmt(s, { dateStyle: "full" }), dow = s => new Date(s + "T00:00Z").getUTCDay();
const holdOf = s => [5, 6].includes(dow(s)) ? B.holdUntilFriSat : B.holdUntil;
const toMin = t => { const [h, m] = t.split(":").map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };

let night = firstNight(), picked = null, built = "";
function nights() {
  if (built === firstNight()) return; built = firstNight(); if (night < built) night = built;
  $("nights").replaceChildren();
  for (let d = built; d <= lastNight(); d = plus(d, 1)) {
    const b = el("button", [5, 6].includes(dow(d)) ? "we" : ""), today = d === iso(bkk()); b.type = "button"; b.dataset.d = d;
    b.append(el("span", "", today ? "คืนนี้" : fmt(d, { weekday: "short" })), el("b", "", String(+d.slice(8))), el("span", "", +d.slice(8) === 1 || d === built ? fmt(d, { month: "short" }) : "\u00a0"));
    b.setAttribute("aria-label", thaiDate(d)); b.onclick = () => { night = d; $("done").hidden = true; $("bookingErr").textContent = ""; paint(); }; $("nights").append(b);
  }
}
function live() {
  const left = toMin(B.closeAt) - (bkk().getUTCHours() * 60 + bkk().getUTCMinutes()), h = Math.floor(left / 60), m = left % 60;
  $("live").textContent = left > 0 ? `ปิดรับจองคืนนี้ใน ${h ? h + " ชม. " : ""}${m ? m + " นาที" : ""}`.trim() : "ปิดรับจองคืนนี้แล้ว จองคืนถัดไปได้เลย";
}

// โต๊ะบนผัง
const btns = [];
const pick = id => { picked = id; $("bookingErr").textContent = ""; $("done").hidden = true; paint(); };
for (const t of F.tables) {
  const off = B.closedTables.includes(t.id), b = el("button", t.zone, t.id); b.type = "button"; b.disabled = off;
  b.style.left = (t.x - 40) / 11.6 + "%"; b.style.top = (t.y - 80) / 11.3 + "%"; b.setAttribute("aria-label", "โต๊ะ " + t.id + (off ? " ไม่เปิดจอง" : ""));
  b.onclick = () => pick(t.id); btns.push(b); $("map").append(b);
}
for (let i = 1; i <= B.maxPeople; i++) {
  const l = el("label"), r = el("input"); r.type = "radio"; r.name = "people"; r.value = i; r.id = "p" + i; r.checked = i === B.maxPeople; l.htmlFor = r.id; l.append(r, String(i)); $("people").append(l);
}
function paint() {
  btns.forEach(b => b.setAttribute("aria-pressed", b.textContent === picked));
  [...$("nights").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.d === night));
  $("selectedTable").textContent = picked || "เลือกโต๊ะ";
  const hold = holdOf(night), name = fmt(night, { weekday: "long", day: "numeric", month: "long" });
  $("tNight").textContent = name; $("tHold").textContent = `มาถึงก่อน ${hold} น.`;
}

// ซูมผัง เริ่มที่เห็นทั้งร้านพอดีจอ
let zoom = 1; const ms = $("mapScroll");
function setZoom(n) { const c = (ms.scrollLeft + ms.clientWidth / 2) / zoom; zoom = Math.max(1, Math.min(2.5, n)); $("map").style.width = zoom * 100 + "%"; ms.scrollLeft = c * zoom - ms.clientWidth / 2; $("zoomOut").disabled = zoom === 1; $("zoomIn").disabled = zoom === 2.5; }
$("zoomOut").onclick = () => setZoom(zoom - .5); $("zoomIn").onclick = () => setZoom(zoom + .5); setZoom(1);

// คำขอจอง เก็บในเครื่องลูกค้าเฉพาะโต๊ะ วัน และจำนวนคน
const KEY = "slay-requests"; let mine = [];
try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) mine = v; } catch {}
function saveMine() { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch {} listMine(); }
function listMine() {
  const up = mine.filter(b => b.date >= plus(iso(bkk()), -1)); $("mine").hidden = !up.length;
  $("myBookings").replaceChildren(...up.map(b => { const r = el("div", "item"), x = el("button"); x.type = "button"; x.append(icon("i-trash")); x.setAttribute("aria-label", `ลบโต๊ะ ${b.id} ออกจากรายการในเครื่องนี้`); x.onclick = () => { mine = mine.filter(m => m !== b); saveMine(); }; r.append(el("span", "", `โต๊ะ ${b.id} ${fmt(b.date, { weekday: "short", day: "numeric", month: "short" })} ${b.people}\u00a0คน`), x); return r; }));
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
  if (night < firstNight()) { nights(); paint(); $("bookingErr").textContent = "ปิดรับจองคืนนี้แล้ว เลือกคืนใหม่ให้แล้ว ตรวจอีกครั้งก่อนกดจอง"; return; }
  const name = $("bName").value.trim(), tel = $("bTel").value.trim(), n = form.elements.people.value;
  const bad = !picked ? ["mapScroll", "เลือกโต๊ะบนผังก่อน"]
    : !name ? ["bName", "ใส่ชื่อผู้จอง"]
    : !/^\+?\d{9,12}$/.test(tel.replace(/[\s()-]/g, "")) ? ["bTel", "ใส่เบอร์โทรให้ครบ เช่น 081 234 5678"]
    : !$("ageCheck").checked ? ["ageCheck", "ยืนยันว่าทุกคนอายุ 20 ปีขึ้นไป"] : null;
  if (bad) { $("bookingErr").textContent = bad[1]; const f = $(bad[0]); if (bad[0] === "mapScroll") f.scrollIntoView({ block: "center" }); else { f.setAttribute("aria-invalid", "true"); f.focus(); } return; }
  $("msg").textContent = `ขอจองโต๊ะ SLAY ROIET\nโต๊ะ: ${picked}\nคืนวันที่: ${thaiDate(night)}\nจำนวน: ${n} คน\nชื่อ: ${name}\nโทร: ${tel}\nทุกคนอายุ 20 ปีขึ้นไป`;
  mine = mine.filter(b => b.id !== picked || b.date !== night); mine.push({ id: picked, date: night, people: n });
  const url = `https://line.me/R/oaMessage/${encodeURIComponent(S.lineId)}/?${encodeURIComponent($("msg").textContent)}`;
  $("sendLine").href = url;
  const copied = copy(); // เริ่มคัดลอกก่อนเปิด LINE และเปิดทันทีในจังหวะที่กด ไม่ให้เบราว์เซอร์บล็อก
  window.open(url, "_blank", "noopener");
  saveMine(); await copied; $("done").hidden = false; $("done").focus();
};

if (S.rewards.show) { $("rewards").hidden = false; for (const r of S.rewards.items) { const i = el("div", "item"); i.append(el("span", "", r.name), el("b", "", `ใช้ยอด ${r.amount.toLocaleString("th-TH")} บาท`)); $("rewardList").append(i); } }
nights(); live(); paint(); listMine();
setInterval(() => { live(); if (built !== firstNight()) { nights(); paint(); } }, 30000);

// ยืนยันอายุ จำไว้จนปิดแท็บ
const gate = $("gate"); let passed = false; try { passed = sessionStorage.getItem("slay-20") === "1"; } catch {}
if (!passed) { gate.showModal(); document.body.style.overflow = "hidden"; }
gate.addEventListener("cancel", e => e.preventDefault());
gate.addEventListener("close", () => { if (!passed) gate.showModal(); });
$("gateYes").onclick = () => { passed = true; try { sessionStorage.setItem("slay-20", "1"); } catch {} document.body.style.overflow = ""; gate.close(); };
$("gateNo").onclick = () => { $("gateAsk").hidden = true; $("gateStop").hidden = false; $("gateStop").focus(); };
$("gateBack").onclick = () => { $("gateStop").hidden = true; $("gateAsk").hidden = false; $("gateYes").focus(); };
}
