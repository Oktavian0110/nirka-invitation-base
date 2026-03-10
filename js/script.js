// 1. Tentukan tanggal acara (Format: Bulan Tanggal, Tahun Jam:Menit:Detik)
const targetDate = new Date("May 10, 2026 09:00:00").getTime();

// 2. Jalankan fungsi ini setiap 1 detik (1000 milidetik)
const countdownInterval = setInterval(function() {
    
    // Dapatkan waktu saat ini
    const now = new Date().getTime();
    
    // Hitung sisa waktu (jarak antara target dan sekarang)
    const distance = targetDate - now;
    
    // 3. Rumus matematika untuk mengubah milidetik menjadi Hari, Jam, Menit, Detik
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // 4. Masukkan hasil perhitungan ke dalam HTML
    // padStart(2, '0') memastikan angka selalu 2 digit (contoh: 9 jadi 09)
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    
    // 5. Apa yang terjadi jika waktu sudah habis?
    if (distance < 0) {
        clearInterval(countdownInterval); // Hentikan hitung mundur
        document.querySelector(".timer-container").innerHTML = "<h3>Acara Sedang Berlangsung!</h3>";
    }
    
}, 1000);

// =========================================
// FITUR PLAY/PAUSE MUSIK
// =========================================
const musicBtn = document.getElementById("music-btn");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

musicBtn.addEventListener("click", function() {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = "▶️ Play Music";
    } else {
        bgMusic.play();
        musicBtn.innerHTML = "⏸️ Pause Music";
    }
    // Balikkan status (jika true jadi false, jika false jadi true)
    isPlaying = !isPlaying;
});

// =========================================
// FITUR FADE-IN ANIMATION ON SCROLL
// =========================================

// 1. Pilih semua elemen yang punya class 'fade-in'
const faders = document.querySelectorAll('.fade-in');

// 2. Buat pengaturan untuk Observer
const appearOptions = {
    threshold: 0.15, // Animasi mulai saat 15% bagian elemen sudah terlihat di layar
    rootMargin: "0px 0px -50px 0px"
};

// 3. Buat Observer-nya
const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        // Jika elemen belum masuk ke layar, diamkan saja
        if (!entry.isIntersecting) {
            return;
        } else {
            // Jika masuk ke layar, tambahkan class 'appear'
            entry.target.classList.add('appear');
            // Berhenti memantau elemen ini agar animasi tidak berulang-ulang
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

// 4. Terapkan Observer ke setiap elemen 'fade-in'
faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// =========================================
// FITUR LIGHTBOX GALLERY
// =========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-lightbox');
const galleryImages = document.querySelectorAll('.gallery-img');

// 1. Looping semua gambar di galeri
galleryImages.forEach(img => {
    // Jika gambar diklik...
    img.addEventListener('click', function() {
        lightbox.style.display = 'flex'; // Munculkan kotaknya
        lightboxImg.src = this.src; // Salin URL foto yang diklik ke dalam lightbox
    });
});

// 2. Jika tombol X diklik, sembunyikan kotak
closeBtn.addEventListener('click', function() {
    lightbox.style.display = 'none';
});

// 3. (Bonus) Jika area hitam di luar foto diklik, sembunyikan kotak juga
lightbox.addEventListener('click', function(e) {
    // Pastikan yang diklik adalah background hitamnya, bukan fotonya
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// =========================================
// FITUR BUKU TAMU (Ucapan & Doa)
// =========================================
const wishesForm = document.getElementById('wishes-form');
const wishesList = document.getElementById('wishes-list');

wishesForm.addEventListener('submit', function(e) {
    // 1. Mencegah halaman me-refresh saat tombol submit ditekan
    e.preventDefault(); 

    // 2. Ambil nilai (value) dari inputan nama dan pesan
    const nameInput = document.getElementById('sender-name').value;
    const messageInput = document.getElementById('sender-message').value;

    // 3. Buat "bungkus" div baru untuk ucapan tersebut
    const newWish = document.createElement('div');
    newWish.classList.add('wish-item'); // Tempelkan class CSS-nya

    // 4. Isi div kosong tadi dengan struktur HTML nama & pesan
    // Backtick (`) digunakan agar kita bisa memasukkan variabel ${...} ke dalam HTML
    newWish.innerHTML = `
        <h4>${nameInput}</h4>
        <p>${messageInput}</p>
        <span class="wish-time">Baru saja</span>
    `;

    // 5. Masukkan elemen baru ke urutan PALING ATAS daftar ucapan
    wishesList.prepend(newWish);

    // 6. Kosongkan form kembali setelah berhasil terkirim
    wishesForm.reset();
});