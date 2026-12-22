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
