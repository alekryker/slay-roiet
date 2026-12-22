/* ข้อมูลร้าน SLAY ROIET: แก้ที่นี่ หน้าเว็บเปลี่ยนตามทั้งหมด
   รูปภาพไม่ต้องแก้ไฟล์นี้ อัปโหลดเข้าโฟลเดอร์ photos/ ได้เลย (ดู README) */
window.SHOP = {
  music: "HIPHOP • R&B • POP • OPENFORMAT",
  hours: "21:00 น. จนดึก",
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

  // โปรโมชั่น แท็บแรกของเมนู เปลี่ยน show เป็น false เพื่อซ่อน
  promo: {
    show: true,
    tab: "โปรโมชั่น",
    time: "00:30",
    items: [
      { name: "SINGHA",  deal: "3 FREE 1", price: 360,  img: "promo-singha3" },
      { name: "REGENCY", deal: "2 MIX 5",  price: 999,  img: "promo-regency2" },
      { name: "REGENCY", deal: "2 FREE 1", price: 1798, img: "promo-regency3" }
    ]
  },

  // เมนู: [ชื่อ, ราคา, รูป, "หมด"]
  // รูปคือชื่อไฟล์ใน assets/menu ไม่ต้องใส่ .webp ถ้าไม่มีรูปใส่ ""  ถ้าของหมดเติม "หมด" ต่อท้าย
  menu: [
    { tab: "เหล้า", groups: [
      { name: "Tequila", items: [["Clase Azul Reposado", 20000, "clase"], ["Eight Reserve", 20000, "eight", "หมด"]] },
      { name: "Cognac",  items: [["Martell VSOP", 3800, "martell"], ["Hennessy VSOP", 3800, "hennessyvsop"], ["Hennessy VS", 2500, "hennessyvs"]] },
      { name: "Vodka",   items: [["Kulov Vodka 1 L", 1400, "kulov"], ["Absolut Vodka", 1500, "absolut"]] },
      { name: "Whiskey", items: [["Jameson 700 ml", 1450, "jameson"], ["Hong Thong", 599, "hongthong"]] },
      { name: "Brandy",  items: [["Regency 500 ml", 899, "regency500"], ["Regency 350 ml", 599, "regency350"]] },
      { name: "Rum",     items: [["Sangsom", 599, "sangsom"]] }
    ] },
    { tab: "เบียร์ โซจู", groups: [
      { name: "Draft beer",  items: [["Singha ทาวเวอร์", 800, "singhatower"], ["Singha เหยือก", 300, ""], ["Budweiser ทาวเวอร์", 850, "budtower"], ["Budweiser เหยือก", 350, ""]] },
      { name: "Beer bottle", items: [["Hoegaarden Rosée", 350, "hoegaarden"], ["Corona", 130, "corona"], ["Asahi 330 ml", 130, "asahi"], ["Stella 310 ml", 100, ""], ["Budweiser 330 ml", 100, "budweiser"], ["Singha 620 ml", 120, "singha"], ["Leo 620 ml", 100, "leo"], ["Chang 620 ml", 100, "chang"]] },
      { name: "Soju",        items: [["Strawberry", 120, "strawberry"], ["Grape", 120, "grape"], ["Peach", 120, "peach"], ["Lychee", 120, "lychee"]] }
    ] },
    { tab: "ไวน์", groups: [
      { name: "Red wine",       items: [["Penfolds Bin 2", 1990, "bin2"], ["Penfolds Koonunga Hill", 1590, "koonunga"], ["Escudo Rojo", 1590, "escudo"], ["Robert Mondavi Cabernet Sauvignon", 1590, "cabernet"], ["Robert Mondavi Merlot", 1590, "merlot"], ["Jacob's Creek Classic", 990, "jacobs"]] },
      { name: "Sparkling wine", items: [["Jacob's Creek Sparkling Rosé", 1590, "rose"], ["Mont Clair Sparkling Brut", 890, "brut"], ["Cosmopolitan Diva", 690, "diva"]] }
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
