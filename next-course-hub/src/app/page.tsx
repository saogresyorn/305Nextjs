export default function HomePage() {
  const siteName = "Student Course Hub";
  const description = "เว็บไซต์รวบรวมข้อมูลรายวิชาสำหรับนักศึกษา ดูรายละเอียดวิชาและหน่วยกิตได้ในที่เดียว";

  return (
    <main className="page">
      <h1>{siteName}</h1>
      <p>{description}</p>

      <section>
        <h2>เหมาะกับใคร</h2>
        <p>
          เว็บไซต์นี้เหมาะสำหรับนักศึกษาที่ต้องการตรวจสอบรายวิชาที่เปิดสอน
          หน่วยกิต และสถานะการลงทะเบียนก่อนตัดสินใจลงเรียน
        </p>
      </section>
    </main>
  );
}
