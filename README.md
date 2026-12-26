# รู้ใจกันแค่ไหน (เวอร์ชันหลายเครื่อง)

เว็บจริง: https://rujai-online.vercel.app

## อัปเดตเว็บ
- เชื่อม GitHub กับโปรเจกต์ `rujai-online` ใน Vercel แล้ว ทุกครั้งที่ branch `main` เปลี่ยน เว็บจะอัปเดตเอง
- ทางสำรอง: ลากโฟลเดอร์นี้ไปวางในหน้า Overview ของโปรเจกต์ `rujai-online` (ห้ามเป็น siam-roads)
- ถ้าผิดพลาด กด Instant Rollback เพื่อกลับไปรุ่นก่อน

## ที่เก็บข้อมูลห้อง
- ใช้ Upstash Redis ชื่อ `rujai-rooms` (แผน Free) เชื่อมผ่านเมนู Storage ของ Vercel ห้องอยู่ได้ 24 ชั่วโมง ไม่หายตอนอัปเดตเว็บ
- ถ้าถอด Redis ออก ระบบจะกลับไปใช้ Runtime Cache ซึ่งห้องอาจหายได้

## โครงสร้าง
- `public/` หน้าเกม (`q1.js`, `q2.js`, `q3.js`, `q4.js` คำถาม / `app.js` เครื่องเดียว / `online.js` หลายเครื่อง / `style.css` หน้าตา)
- `api/room.js` ทางเข้าของห้อง, `lib/room.js` กติกา, `lib/store.js` ที่เก็บข้อมูล
