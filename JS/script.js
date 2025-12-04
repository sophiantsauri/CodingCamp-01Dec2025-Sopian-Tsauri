// --- 1. Fungsi untuk Menampilkan Waktu Saat Ini ---
function displayCurrentTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        const now = new Date();
        const options = {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZoneName: 'short'
        };
        // Menggunakan id-ID untuk format tanggal/bulan Indonesia, atau en-GB/en-US
        // Sesuai mockup, kita gunakan format Inggris (misal: Fri Jun 17 2002 11:27:28 GMT+0100)
        const currentTimeString = now.toLocaleTimeString('en-US', options);
        timeElement.textContent = currentTimeString;
    }
}

// --- 2. Fungsi untuk Mengisi Pesan Selamat Datang Dinamis (Tugas No. 4) ---
function dynamicGreeting() {
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        // Meminta nama pengguna
        const userName = prompt("Silakan masukkan Nama Anda untuk pesan selamat datang:");
        
        if (userName && userName.trim() !== '') {
            greetingElement.textContent = `Hi ${userName}, Welcome To Website`;
        } else {
            greetingElement.textContent = `Hi Harfi, Welcome To Website`; // Kembali ke default mockup jika kosong
        }
    }
}

// --- 3. Fungsi untuk Validasi dan Menampilkan Data Formulir (Tugas No. 5) ---
function handleFormSubmission(event) {
    event.preventDefault();

    const form = event.target;
    const name = form.elements['name'].value.trim();
    const birthDate = form.elements['birth-date'].value.trim();
    const message = form.elements['message'].value.trim();
    const genderElement = form.elements['gender'];
    const outputData = document.getElementById('output-data');

    // Mengambil nilai Jenis Kelamin yang dipilih
    let gender = '';
    if (genderElement.value) {
        gender = genderElement.value;
    } else {
        alert("Mohon pilih Jenis Kelamin.");
        return;
    }
    
    // --- VALIDASI ---
    if (!name || !birthDate || !message) {
        alert("Semua kolom harus diisi!");
        return; 
    }
    
    // --- MENAMPILKAN DATA di HTML ---
    // Format Tanggal Lahir (Opsional: ubah format YYYY-MM-DD menjadi DD/MM/YYYY)
    // Contoh input: 2023-04-02 -> Output: 02/04/2023
    const [year, month, day] = birthDate.split('-');
    const formattedBirthDate = `${day}/${month}/${year}`;

    const outputHTML = `
        <p>Nama: ${name}</p>
        <p>Tanggal Lahir: ${formattedBirthDate}</p>
        <p>Jenis Kelamin: ${gender}</p>
        <p>Pesan: ${message.replace(/\n/g, '<br>')}</p>
    `;

    outputData.innerHTML = outputHTML;
    alert("Pesan Berhasil Terkirim!");
    
    // form.reset(); // Opsional: Hapus komentar ini jika Anda ingin form di-reset setelah submit
}

// --- Menjalankan Fungsi Saat Halaman Dimuat ---
document.addEventListener('DOMContentLoaded', () => {
    // Jalankan fungsi sapaan saat halaman dimuat
    dynamicGreeting(); 
    
    // Tampilkan waktu saat ini
    displayCurrentTime();
    // Perbarui waktu setiap detik (opsional)
    // setInterval(displayCurrentTime, 1000);

    // Tambahkan event listener ke formulir
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
    }
});