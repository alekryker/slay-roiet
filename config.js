/* ข้อมูลร้าน SLAY ROIET: แก้ที่นี่ หน้าเว็บเปลี่ยนตามทั้งหมด
   รูปภาพไม่ต้องแก้ไฟล์นี้ อัปโหลดเข้าโฟลเดอร์ photos/ ได้เลย (ดู README) */
window.SHOP = {
  tagline: "เหมือนทองหล่อมาอยู่ร้อยเอ็ด",
  music: "Hip-hop / R&B / Pop / Open format",
  hours: "21:00 น. จนดึก",
  openAt: "21:00",
  phone: "",                       // ใส่แล้วจะมีปุ่มโทร เช่น "0812345678"

  line: "https://lin.ee/nn11fpK",
  lineId: "@637fiery",             // ใช้เปิดแชตพร้อมข้อความจอง
  address: "323/6 อ.เมือง จ.ร้อยเอ็ด 45000",
  map: "https://maps.app.goo.gl/cZu27pUjTnU7KSZE6",
  instagram: "https://www.instagram.com/slay.roiet/",
  facebook: "https://www.facebook.com/share/1DsesAKhAW/",
  tiktok: "https://www.tiktok.com/@slay.roiet",

  booking: {
    daysAhead: 30,
    maxPeople: 4,
    closeAt: "22:00",              // ปิดรับจองของคืนนั้น
    holdUntil: "23:30",            // รับโต๊ะก่อนเวลานี้
    holdUntilFriSat: "22:30",
    closedTables: []               // โต๊ะที่ไม่เปิดให้จอง เช่น ["VIP1", "T5"]
  },

  // เมนู: [ชื่อ, ราคา] ถ้าของหมดเติม "หมด" เป็นตัวที่สาม เช่น ["Chang 620 ml", 100, "หมด"]
  menu: [
    { tab: "สุรา", groups: [
      { name: "Tequila", items: [["Clase Azul Reposado", 20000], ["Eight Reserve", 20000, "หมด"]] },
      { name: "Cognac",  items: [["Martell VSOP", 3800], ["Hennessy VSOP", 3800], ["Hennessy VS", 2500]] },
      { name: "Vodka",   items: [["Kulov Vodka 1 L", 1400], ["Absolut Vodka", 1500]] },
      { name: "Whiskey", items: [["Jameson 700 ml", 1450], ["Hong Thong", 599]] },
      { name: "Brandy",  items: [["Regency 500 ml", 899], ["Regency 350 ml", 599]] },
      { name: "Rum",     items: [["Sangsom", 599]] }
    ] },
    { tab: "เบียร์ โซจู", groups: [
      { name: "Draft beer",  items: [["Singha ทาวเวอร์", 800], ["Singha เหยือก", 300], ["Budweiser ทาวเวอร์", 850], ["Budweiser เหยือก", 350]] },
      { name: "Beer bottle", items: [["Hoegaarden Rosée", 350], ["Corona", 130], ["Asahi 330 ml", 130], ["Stella 310 ml", 100], ["Budweiser 330 ml", 100], ["Singha 620 ml", 120], ["Leo 620 ml", 100], ["Chang 620 ml", 100]] },
      { name: "Soju",        items: [["Strawberry", 120], ["Grape", 120], ["Peach", 120], ["Lychee", 120]] }
    ] },
    { tab: "ไวน์", groups: [
      { name: "Red wine",       items: [["Penfolds Bin 2", 1990], ["Penfolds Koonunga Hill", 1590], ["Escudo Rojo", 1590], ["Robert Mondavi Cabernet Sauvignon", 1590], ["Robert Mondavi Merlot", 1590], ["Jacob's Creek Classic", 990]] },
      { name: "Sparkling wine", items: [["Jacob's Creek Sparkling Rosé", 1590], ["Mont Clair Sparkling Brut", 890], ["Cosmopolitan Diva", 690]] }
    ] },
    { tab: "ไม่มีแอลกอฮอล์", groups: [
      { name: "Soft drink", items: [["น้ำเปล่า", 50], ["โค้ก", 50], ["โซดา", 50], ["สไปรท์", 50], ["สิงห์เลมอนโซดา", 50], ["ชเวปส์เลมอนโซดา", 50], ["ชเวปส์โทนิค", 50], ["น้ำแข็ง", 60]] }
    ] }
  ],

  // เปลี่ยน show เป็น true เมื่อพร้อมให้ลูกค้าแลกจริง
  rewards: {
    show: false,
    items: [
      { amount: 500,  name: "ส่วนลดอาหาร 20 บาท" },
      { amount: 1000, name: "ส่วนลดอาหาร 50 บาท" },
      { amount: 2000, name: "ส่วนลดอาหาร 150 บาท" },
      { amount: 3000, name: "เสื้อ SLAY" }
    ]
  }
};
