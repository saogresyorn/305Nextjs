วิธีใช้ไฟล์ชุดนี้
==================

1. สร้างโปรเจกต์ตามใบงาน (ต้องมีเน็ตตอนนี้ เพราะต้องโหลดแพ็กเกจ):
   npx create-next-app@latest next-course-hub
   ตอบคำถามตามตารางในข้อ 1.2 ของใบงาน (TypeScript=Yes, ESLint=Yes,
   Tailwind CSS=No, src directory=Yes, App Router=Yes, Import alias=Yes @/*)

2. คัดลอกไฟล์ในโฟลเดอร์นี้ทับไฟล์ในโปรเจกต์ที่สร้างไว้ ตามตำแหน่ง:
   src/app/page.tsx
   src/app/layout.tsx
   src/app/globals.css
   src/app/courses/page.tsx      (ไฟล์ใหม่ ต้องสร้างโฟลเดอร์ courses เอง)
   src/app/about/page.tsx        (ไฟล์ใหม่ ต้องสร้างโฟลเดอร์ about เอง)
   src/components/Navbar.tsx     (ไฟล์ใหม่ ต้องสร้างโฟลเดอร์ components เอง)

3. รันโปรเจกต์:
   cd next-course-hub
   npm run dev
   แล้วเปิด http://localhost:3000

4. ก่อนส่งงาน ตรวจ Type และ Build:
   npx tsc --noEmit
   npm run build
