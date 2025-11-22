function updateClock() {
    const now = new window.Date();
    
    // ดึงค่าเวลา
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    
    // อัปเดตเวลาใน HTML
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
    
    // ดึงค่าวันที่
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options); // เปลี่ยนเป็น 'th-TH' ได้ถ้าอยากได้ภาษาไทย
    
    // อัปเดตวันที่
    document.getElementById('date').textContent = dateString;
}

// เรียกใช้ฟังก์ชันทุกๆ 1 วินาที (1000 ms)
setInterval(updateClock, 1000);

// เรียกครั้งแรกทันทีเพื่อไม่ให้เลข 00:00:00 ค้างตอนโหลด
updateClock();