# NAKHON PATHOM Explore More

เว็บแนะนำสถานที่ท่องเที่ยวในจังหวัดนครปฐม สร้างด้วย React + Vite

## วิธีรัน
1. ติดตั้ง Node.js (แนะนำ Node.js 20 หรือใหม่กว่า)
2. แตกไฟล์ ZIP
3. เปิด Terminal ในโฟลเดอร์โปรเจกต์
4. รันคำสั่ง:

```bash
npm install
npm run dev
```

5. เปิด URL ที่ Vite แสดง เช่น http://localhost:5173

## Build สำหรับตรวจสอบ
```bash
npm run build
npm run preview
```

## ก่อน Deploy GitHub Pages
แก้ `base` ใน `vite.config.js` ให้ตรงกับชื่อ Repository เช่น
`base: '/ชื่อ-repository/'`
แล้วใช้ GitHub Actions workflow สำหรับ Pages

หมายเหตุ: ภาพตัวอย่างโหลดจาก Unsplash ต้องเชื่อมต่ออินเทอร์เน็ต
