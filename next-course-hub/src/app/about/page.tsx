export default function AboutPage() {
  const siteName = "Student Course Hub";
  const purpose = "ใช้บันทึกและดูข้อมูลรายวิชาสำหรับนักศึกษา";
  const author = "กฤษณุพงษ์ ดวงเทพ (6804101305)";

  return (
    <main className="page">
      <h1>เกี่ยวกับเว็บไซต์</h1>
      <p>
        {siteName} เป็นเว็บไซต์รวบรวมข้อมูลรายวิชา สร้างขึ้นเพื่อ{purpose}
      </p>

      <section>
        <h2>ผู้จัดทำ</h2>
        <p>{author}</p>
        <p>รายวิชา 10301231 เว็บเทคโนโลยี</p>
      </section>
    </main>
  );
}
