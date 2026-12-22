{
document.documentElement.classList.add("js");
const S = window.SHOP, $ = id => document.getElementById(id);
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const hhmm = n => `${String(Math.floor(n / 60) % 24).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
const openM = mins(S.open), closeM = mins(S.close) <= openM ? mins(S.close) + 1440 : mins(S.close);

// เวลาไทย (UTC+7) เสมอ ไม่ว่าผู้ชมอยู่ที่ไหน
const now = () => {
  const d = new Date(Date.now() + 7 * 36e5);
  let day = d.getUTCDay(), min = d.getUTCHours() * 60 + d.getUTCMinutes();
  // หลังเที่ยงคืนแต่ร้านยังไม่ปิด ให้นับเป็นคืนก่อนหน้า
  if (min + 1440 < closeM) { day = (day + 6) % 7; min += 1440; }
  return { day, min, iso: d.toISOString().slice(0, 10) };
};

function live() {
  const { day, min } = now(), today = S.week[day], el = $("status");
  const on = !today.closed && min >= openM && min < closeM;
  el.classList.toggle("on", on);
  let text;
  if (on) text = `เปิดอยู่ ถึง ${S.close} น.`;
  else if (!today.closed && min < openM) text = `วันนี้เปิด ${S.open} น.`;
  else {
    let n = 1; while (n < 8 && S.week[(day + n) % 7].closed) n++;
    text = n > 7 ? "ปิดชั่วคราว" : `ปิดแล้ว เปิดอีกครั้ง${n === 1 ? "พรุ่งนี้" : "วัน" + S.week[(day + n) % 7].day} ${S.open} น.`;
    if (today.closed) text = text.replace("ปิดแล้ว", "วันนี้ร้านหยุด");
  }
  if (el.textContent !== text) el.textContent = text;
  $("week").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => {
    const d = S.week[i], t = i === day;
    return `<li class="${t ? "now" : ""} ${d.closed ? "off" : ""}"><i class="fi-sr-${d.closed ? "door-open" : esc(d.icon)}" aria-hidden="true"></i><div>${t ? "<em>วันนี้</em>" : ""}${esc(d.day)}</div><b>${d.closed ? "ร้านหยุด" : esc(d.title)}</b><span>${d.closed ? "" : esc(d.note)}</span></li>`;
  }).join("");
}
live(); setInterval(live, 60000);

$("sample").hidden = !S.sample;
$("foodList").innerHTML = S.food.map(f => `<li><i class="fi-sr-${esc(f.icon)}" aria-hidden="true"></i><div><h3>${esc(f.name)}</h3><p>${esc(f.note)}</p></div>${f.price == null ? "" : `<strong>${esc(f.price)} บาท</strong>`}</li>`).join("");
$("zones").innerHTML = S.zones.map((z, i) => `<label for="z-${esc(z.id)}"><input type="radio" id="z-${esc(z.id)}" name="zone" value="${esc(z.name)}" ${i ? "" : "checked"}>${esc(z.name)}<small>${esc(z.note)}</small></label>`).join("");

// ติดต่อ
const off = S.week.filter(d => d.closed).map(d => d.day);
$("cHours").textContent = `${S.open} ถึง ${S.close} น. ${off.length ? "หยุดวัน" + off.join(" ") : "ทุกวัน"}`;
$("cAddr").textContent = S.address || "จังหวัดร้อยเอ็ด (ที่อยู่ละเอียดจะแจ้งเร็ว ๆ นี้)";
if (S.phone) { const a = document.createElement("a"); a.href = "tel:" + S.phone.replace(/[^\d+]/g, ""); a.textContent = S.phone; $("cTel").append(a); }
else $("cTel").textContent = "จะแจ้งเร็ว ๆ นี้";
const line = S.lineId && encodeURIComponent(S.lineId);
$("links").innerHTML = [
  [S.mapUrl, "fi-sr-route", "นำทางด้วย Google Maps"],
  [line && `https://line.me/R/ti/p/${line}`, "fi-brands-line", "LINE"],
  [S.facebook, "fi-brands-facebook", "Facebook"],
  [S.instagram, "fi-brands-instagram", "Instagram"],
  [S.tiktok, "fi-brands-tik-tok", "TikTok"]
].filter(l => l[0]).map(([u, i, t]) => `<a class="btn ink" href="${esc(u)}" target="_blank" rel="noopener"><i class="${i}" aria-hidden="true"></i>${t}</a>`).join("")
  || `<a class="btn ink" href="#book"><i class="fi-sr-calendar-clock" aria-hidden="true"></i>จองโต๊ะ</a>`;

// จองโต๊ะ
const f = $("form"), last = mins(S.lastBooking) < openM ? mins(S.lastBooking) + 1440 : mins(S.lastBooking);
for (let t = openM; t <= last; t += 30) $("fTime").add(new Option(hhmm(t) + " น.", hhmm(t)));
const dayOf = iso => new Date(iso + "T00:00Z").getUTCDay();
$("fDate").min = now().iso;
{ // วันแรกที่ยังจองได้
  const n = now(), d = new Date(n.iso + "T00:00Z");
  if (n.min > last) d.setUTCDate(d.getUTCDate() + (n.min >= 1440 ? 0 : 1));
  for (let i = 0; i < 7 && S.week[d.getUTCDay()].closed; i++) d.setUTCDate(d.getUTCDate() + 1);
  $("fDate").value = d.toISOString().slice(0, 10);
}
$("send").innerHTML = line ? `<i class="fi-brands-line" aria-hidden="true"></i>ส่งคำขอจองทาง LINE` : `<i class="fi-sr-copy" aria-hidden="true"></i>คัดลอกข้อความจอง`;

f.addEventListener("input", e => { e.target.removeAttribute("aria-invalid"); $("err").textContent = ""; $("done").hidden = true; });
f.addEventListener("submit", async e => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f)), n = now(), p = Number(v.people);
  let bad;
  if (!v.name.trim()) bad = ["fName", "ใส่ชื่อผู้จอง"];
  else if (!/^\+?\d{9,12}$/.test(v.tel.replace(/[\s()-]/g, ""))) bad = ["fTel", "ใส่เบอร์โทรให้ครบ เช่น 081 234 5678"];
  else if (!v.date || v.date < n.iso) bad = ["fDate", "เลือกวันที่ตั้งแต่วันนี้เป็นต้นไป"];
  else if (S.week[dayOf(v.date)].closed) bad = ["fDate", `ร้านหยุดวัน${S.week[dayOf(v.date)].day} เลือกวันอื่น`];
  else if (v.date === n.iso && n.min < 1440 && mins(v.time) + (mins(v.time) < openM ? 1440 : 0) <= n.min) bad = ["fTime", "เวลานี้ผ่านไปแล้ว เลือกเวลาหรือวันอื่น"];
  else if (!Number.isInteger(p) || p < 1 || p > 20) bad = ["fPeople", "จองผ่านเว็บได้ 1 ถึง 20 คน"];
  if (bad) { $("err").textContent = bad[1]; $(bad[0]).setAttribute("aria-invalid", "true"); $(bad[0]).focus(); return; }

  const date = new Intl.DateTimeFormat("th-TH", { dateStyle: "full", timeZone: "UTC" }).format(new Date(v.date + "T00:00Z"));
  const msg = [`ขอจองโต๊ะ SLAYROIET`, `ชื่อ: ${v.name.trim()}`, `โทร: ${v.tel.trim()}`, `วันที่: ${date}`, `เวลา: ${v.time} น.`, `จำนวน: ${p} คน`, `โซน: ${v.zone}`, v.note.trim() && `หมายเหตุ: ${v.note.trim()}`].filter(Boolean).join("\n");
  $("msg").textContent = msg;
  let text;
  if (line) {
    window.open(`https://line.me/R/oaMessage/${line}/?${encodeURIComponent(msg)}`, "_blank", "noopener");
    text = "กดส่งใน LINE แล้วรอร้านยืนยัน ถ้า LINE ไม่เปิด คัดลอกข้อความนี้ส่งให้ร้านได้";
  } else {
    let ok = false;
    try { await navigator.clipboard.writeText(msg); ok = true; } catch {}
    text = (ok ? "คัดลอกแล้ว " : "คัดลอกข้อความด้านล่าง ") + "ส่งให้ร้านทางช่องทางที่คุณติดต่ออยู่ การจองยังไม่สมบูรณ์จนกว่าร้านจะยืนยัน";
  }
  $("doneText").textContent = text;
  $("done").hidden = false; $("done").focus();
});

// เมนูมือถือ
const nav = $("nav"), mb = $("menuBtn"), menu = o => { nav.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); mb.firstElementChild.className = o ? "fi-sr-cross" : "fi-sr-menu-burger"; };
mb.onclick = () => menu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) menu(false); };
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); mb.focus(); } });

// ยืนยันอายุ จำไว้จนปิดเบราว์เซอร์
const gate = $("gate"), KEY = "slay-20";
let passed = false; try { passed = sessionStorage.getItem(KEY) === "1"; } catch {}
if (!passed) { gate.showModal(); document.body.style.overflow = "hidden"; }
gate.addEventListener("cancel", e => e.preventDefault());
gate.addEventListener("close", () => { if (!passed) gate.showModal(); });
$("gateYes").onclick = () => { passed = true; try { sessionStorage.setItem(KEY, "1"); } catch {} document.body.style.overflow = ""; gate.close(); };
$("gateNo").onclick = () => { $("gateAsk").hidden = true; $("gateStop").hidden = false; $("gateStop").focus(); };
$("gateBack").onclick = () => { $("gateStop").hidden = true; $("gateAsk").hidden = false; $("gateYes").focus(); };
}
