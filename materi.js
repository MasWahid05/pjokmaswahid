/* =====================================================================
   DATA WEB UTAMA PJOK — profil guru dan isi folder setiap kelas
   Cara menambah materi baru (bisa langsung di github.com, tombol pensil):
   1. Salin satu blok { ... } di bagian MATERI, tempel di bawahnya, beri koma.
   2. Ganti kelas (1-9), semester (1 = Ganjil, 2 = Genap), judul, ringkas, dan link.
   3. Klik "Commit changes". Web utama berubah dalam 1-2 menit.
   Materi otomatis masuk ke folder kelasnya, di kolom semesternya.
   Semester yang belum punya materi tampil "Segera hadir".
   ===================================================================== */
window.PROFIL = {
  nama: "Syaifudin Wahid",
  gelar: "M.Pd",
  sapaan: "Mr.",
  peran: "Physical Education Teacher",
  sekolah: ["SD Jaya Manggala", "SMP Jaya Manggala"],
  kota: "Tangerang",
  motto: "Move, play, grow.",
  tentang: "Physical Education, Sports, and Health is more than just exercise. Here we learn to move correctly, play fairly, and keep our bodies healthy. Open your class folder, choose a lesson, then take on the challenges on your phone or on the classroom screen.",
  // Tautan tambahan (opsional). Kosongkan link bila tidak dipakai.
  tautan: [
    // { label: "Instagram", link: "" },
  ]
};

window.MATERI = [
  /* ---------- SD ---------- */
  {
    kelas: 1, semester: 1, jenjang: "SD",
    judul: "Ayo Berpindah!",
    sub: "Jalan, Lari, Lompat, Loncat",
    ringkas: "Menirukan gerak binatang: kucing berjalan, kuda berlari, kijang melompat, katak meloncat. Ada aba-aba ajaib, permainan sentuh, dan kuis.",
    topik: ["Gerak Lokomotor", "Gerak Binatang"],
    ikon: "lari", warna: "#FF7A1F",
    link: "https://maswahid05.github.io/Mpilokomotorkelas1/"
  },
  {
    kelas: 1, semester: 1, jenjang: "SD",
    judul: "Asyik Main Bola!",
    sub: "Bab 3 · Bergerak Menggunakan Benda",
    ringkas: "Melempar, menangkap, memukul balon, menendang, dan menggiring bola, lalu main Bola Keranjang dan Bola Roket.",
    topik: ["Gerak Manipulatif", "Bab 3"],
    ikon: "bola", warna: "#1E88E5",
    link: "https://maswahid05.github.io/Mpimanipulatifkelas1/"
  },
  {
    kelas: 2, semester: 1, jenjang: "SD",
    judul: "Sehatkan Badanmu!",
    sub: "Bab 3 · Cepat, Lentur, Seimbang",
    ringkas: "Berlatih cepat seperti kelinci, lentur seperti kucing, dan seimbang seperti bangau. Ada aba-aba, lampu gerak, pos latihan, permainan sentuh, dan kuis.",
    topik: ["Bab 3", "Kebugaran"],
    ikon: "jantung", warna: "#16A34A",
    link: "https://maswahid05.github.io/Mpibab3kelas2/"
  },
  {
    kelas: 3, semester: 1, jenjang: "SD",
    judul: "Ayo, Bervariasi!",
    sub: "Bab 1–2 · Variasi Lokomotor & Nonlokomotor",
    ringkas: "Variasi jalan, lari, lompat, loncat, lalu memutar, meliuk, mengayun, menekuk, dan menjaga keseimbangan. Ada aba-aba, pos gerak, permainan sentuh, dan kuis acak.",
    topik: ["Bab 1–2", "Gerak Dasar"],
    ikon: "lari", warna: "#EA580C",
    link: "https://maswahid05.github.io/Mpibab1kelas3/"
  },
  {
    kelas: 3, semester: 1, jenjang: "SD",
    judul: "Asyik Main Bola!",
    sub: "Bab 3 · Variasi Gerak Manipulatif",
    ringkas: "Lemparan melambung, mendatar, dan menyusur tanah, menangkap bola, serta menendang dengan kaki dalam, luar, dan punggung kaki.",
    topik: ["Bab 3", "Gerak Manipulatif"],
    ikon: "bola", warna: "#2563EB",
    link: "https://maswahid05.github.io/Mpibab3kelas3/"
  },
  {
    kelas: 3, semester: 1, jenjang: "SD",
    judul: "Pesilat Kecil!",
    sub: "Bela Diri Pencak Silat",
    ringkas: "Mengenal bela diri asli Indonesia, lalu sikap siap, hormat, pasang, kuda-kuda, pukulan, tendangan, dan tangkisan dengan aman.",
    topik: ["Pencak Silat", "Bela Diri"],
    ikon: "lari", warna: "#C0262D",
    link: "https://maswahid05.github.io/Mpisilatkelas3/"
  },
  {
    kelas: 4, semester: 1, jenjang: "SD",
    judul: "Ayo, Bergerak!",
    sub: "Bab 1 · Ayo, Bergerak!",
    ringkas: "Gerak berpindah tempat, gerak di tempat, gerak memakai benda, dan bergerak di air dengan aman. Materi bergambar, permainan, dan kuis acak.",
    topik: ["Bab 1", "Gerak Dasar"],
    ikon: "lari", warna: "#EA580C",
    link: "https://maswahid05.github.io/Mpibab1kelas4/"
  },
  {
    kelas: 4, semester: 1, jenjang: "SD",
    judul: "Ayo, Bermain!",
    sub: "Bab 2 · Ayo, Bermain!",
    ringkas: "Permainan invasi, net, lapangan, target, dan kerja sama. Ada boling botol, kasti mini, dan banyak game di rumah.",
    topik: ["Bab 2", "Permainan"],
    ikon: "bola", warna: "#2563EB",
    link: "https://maswahid05.github.io/Mpibab2kelas4/"
  },
  {
    kelas: 4, semester: 1, jenjang: "SD",
    judul: "Rangkai Gerakmu!",
    sub: "Bab 3 · Ayo, Merangkai Gerak!",
    ringkas: "Gerak berirama 1 × 8, senam keseimbangan dan guling depan, serta gerak dasar pencak silat.",
    topik: ["Bab 3", "Rangkaian Gerak"],
    ikon: "piala", warna: "#DB2777",
    link: "https://maswahid05.github.io/Mpibab3kelas4/"
  },
  {
    kelas: 4, semester: 2, jenjang: "SD",
    judul: "Petualangan Tubuh Bugar",
    sub: "Ayo, Bugarkan Tubuhmu!",
    ringkas: "Mengenal kebugaran jasmani dan aktivitas fisik yang menyenangkan, lalu menguji pemahaman lewat kuis dan permainan seret-lepas.",
    topik: ["Kebugaran", "Aktivitas Fisik"],
    ikon: "lari", warna: "#0EA5E9",
    link: "https://maswahid05.github.io/Mpikebugaranjasmani/"
  },
  {
    kelas: 5, semester: 1, jenjang: "SD",
    judul: "Ayo Jelajah Gerak!",
    sub: "Bab 1 · Eksplorasi Gerak",
    ringkas: "Jalan, lari, lompat, loncat, melempar-menangkap, menendang-menghentikan bola, dan gerak aman di air. Ada aba-aba, pos gerak, permainan sentuh, dan kuis 15 soal.",
    topik: ["Bab 1", "Gerak Dasar"],
    ikon: "lari", warna: "#F05A28",
    link: "https://maswahid05.github.io/Mpibab1kelas5/"
  },
  {
    kelas: 5, semester: 1, jenjang: "SD",
    judul: "Gerak Cerdas!",
    sub: "Bab 2 · Berpikir Cerdas, Bergerak Taktis",
    ringkas: "Kesadaran ruang, usaha, dan hubungan saat bergerak, lalu memperkirakan dan menguji strategi tim di papan taktik.",
    topik: ["Bab 2", "Strategi"],
    ikon: "bola", warna: "#0E8F6E",
    link: "https://maswahid05.github.io/Mpibab2kelas5/"
  },
  {
    kelas: 5, semester: 1, jenjang: "SD",
    judul: "Racik Permainanmu!",
    sub: "Bab 3 · Aturan Baru, Permainan Seru",
    ringkas: "Unsur dan prinsip permainan, modifikasi yang inklusif, lalu merancang dan menguji permainan baru buatan kelompokmu.",
    topik: ["Bab 3", "Modifikasi Permainan"],
    ikon: "piala", warna: "#7A3FD1",
    link: "https://maswahid05.github.io/Mpibab3kelas5/"
  },
  {
    kelas: 6, semester: 1, jenjang: "SD",
    judul: "Energi Super",
    sub: "Algoritma Gerak untuk Jantung Sehat",
    ringkas: "Kebugaran jasmani yang digabung dengan koding: susun algoritma gerak, ukur denyut nadi, dan jaga jantung tetap sehat.",
    topik: ["Kebugaran", "Koding"],
    ikon: "jantung", warna: "#E8323F",
    link: "https://maswahid05.github.io/Mpikebugaranjasmanivi/"
  },
  {
    kelas: 6, semester: 1, jenjang: "SD",
    judul: "Pesilat Cilik!",
    sub: "Bab 4 · Aktivitas Bela Diri Pencak Silat",
    ringkas: "Sikap hormat, kuda-kuda, pukulan, tendangan depan-T-sabit, tangkisan, elakan, dan kombinasinya. Materi bergambar, gerakan beranimasi, 10 permainan, main di rumah, dan kuis acak.",
    topik: ["Bab 4", "Pencak Silat"],
    ikon: "lari", warna: "#C0262D",
    link: "https://maswahid05.github.io/Mpibab4kelas6/"
  },

  /* ---------- SMP ---------- */
  {
    kelas: 7, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Mesin Waktu Basket",
    sub: "Sejarah Bola Basket",
    ringkas: "Menjelajah sejarah bola basket dari keranjang persik sampai sekarang, dengan kuis 15 soal dan tantangan seret-lepas.",
    topik: ["Bola Basket", "Sejarah"],
    ikon: "jam", warna: "#B45309",
    link: "https://maswahid05.github.io/Mpisejarahbasket/"
  },
  {
    kelas: 7, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Dari Keranjang ke Ring",
    sub: "Sejarah dan Gerak Dasar Bola Basket",
    ringkas: "Sejarah bola basket, menggiring, mengoper, menangkap, menembak BEEF, menguasai ruang, dan mencoba aturan yang adil.",
    topik: ["Bola Basket", "Gerak Dasar"],
    ikon: "basket", warna: "#1565C0",
    link: "https://maswahid05.github.io/Mpibasketkelas7/"
  },
  {
    kelas: 7, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Naik Level!",
    sub: "Bab 1 · Meningkatkan Keterampilan Gerak",
    ringkas: "Gerak dasar ke gerak spesifik, cara tubuh belajar gerak baru, dan umpan balik visual, kinestetik, auditori, HA dan KT.",
    topik: ["Bab 1", "Keterampilan Gerak"],
    ikon: "lari", warna: "#0F9D8A",
    link: "https://maswahid05.github.io/Mpibab1kelas7/"
  },
  {
    kelas: 7, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Kuasai Ruang!",
    sub: "Bab 2 · Memperagakan Strategi Gerak",
    ringkas: "Masalah taktik, konsep ruang, gerak dengan dan tanpa bola, serta memilih pertahanan zona atau satu lawan satu.",
    topik: ["Bab 2", "Strategi Gerak"],
    ikon: "bola", warna: "#5B3CC4",
    link: "https://maswahid05.github.io/Mpibab2kelas7/"
  },
  {
    kelas: 7, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Gerak Cerdas",
    sub: "Bab 3 · Belajar Melalui Gerak",
    ringkas: "Konsep gerak, empat fase gerak, enam jenis transfer keterampilan, dan solusi masalah gerak lewat permainan kecil.",
    topik: ["Bab 3", "Belajar Gerak"],
    ikon: "piala", warna: "#D9480F",
    link: "https://maswahid05.github.io/Mpibab3kelas7/"
  },
  {
    kelas: 8, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Satu Bola, Semua Bermain",
    sub: "Variasi Teknik dan Permainan Modifikasi",
    ringkas: "Operan atas kepala, crossover, lay up kanan dan kiri, merancang aturan sendiri, dan praktik RICE.",
    topik: ["Bola Basket", "Modifikasi"],
    ikon: "basket", warna: "#1E9B4C",
    link: "https://maswahid05.github.io/Mpibasketkelas8/"
  },
  {
    kelas: 8, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Gerak Efektif!",
    sub: "Bab 1 · Mengefektifkan Gerak",
    ringkas: "Komponen gerak, gaya dan hukum Newton, latihan kekuatan dan power, serta analisis gerak per fase. Materi bergambar, permainan, dan kuis acak.",
    topik: ["Bab 1", "Gaya & Gerak"],
    ikon: "lari", warna: "#16A34A",
    link: "https://maswahid05.github.io/Mpibab1kelas8/"
  },
  {
    kelas: 8, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Ilmu Lintasan!",
    sub: "Bab 2 · Menerapkan Konsep Gerak",
    ringkas: "Gerak parabola dan proyektil, rahasia sudut lepas, serta keseimbangan dan stabilitas tubuh. Ada eksperimen kelas dan game di rumah.",
    topik: ["Bab 2", "Konsep Gerak"],
    ikon: "bola", warna: "#0D9488",
    link: "https://maswahid05.github.io/Mpibab2kelas8/"
  },
  {
    kelas: 8, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Atur Strategi!",
    sub: "Bab 3 · Menyusun dan Menerapkan Strategi Gerak",
    ringkas: "Strategi dan taktik, menyusun rencana tim, menyerang dan bertahan, lalu analisis keberhasilan dengan data. Ada papan strategi.",
    topik: ["Bab 3", "Strategi"],
    ikon: "piala", warna: "#4D7C0F",
    link: "https://maswahid05.github.io/Mpibab3kelas8/"
  },
  {
    kelas: 9, semester: 1, jenjang: "SMP", sembunyi: true, /* disembunyikan sampai ASAS selesai */
    judul: "Liga Basket Kelas",
    sub: "Bermain, Memimpin, dan Melayani",
    ringkas: "Liga 8 tim dengan peran kapten, wasit, skorer, jurnalis, dan petugas P3K. Susun strategi dan jaga fair play.",
    topik: ["Bola Basket", "Liga Kelas"],
    ikon: "piala", warna: "#C62828",
    link: "https://maswahid05.github.io/Mpibasketkelas9/"
    },
  {
    kelas: 7, semester: 1, jenjang: "SMP",
    judul: "Basket, Voli, Silat, Bulu Tangkis & Sprint",
    sub: "Rangkuman Materi Semester 1",
    ringkas: "Chest pass, lay-up, passing voli, rotasi, kuda-kuda, tangkisan, pegangan raket, lob–netting–smash, dan start jongkok. Materi bergambar, game, dan kuis acak.",
    topik: ["Bola Besar", "Silat", "Atletik"],
    ikon: "piala", warna: "#1565C0",
    link: "https://maswahid05.github.io/Mpisemester1kelas7/"
  },
  {
    kelas: 8, semester: 1, jenjang: "SMP",
    judul: "Permainan Bola & Raket, Kebugaran & Pergaulan Sehat",
    sub: "Rangkuman Materi Semester 1",
    ringkas: "Sepak bola, basket, voli, bulu tangkis, tenis meja, kebugaran terkait keterampilan, menolak pergaulan bebas dengan CLEAR, dan sportivitas.",
    topik: ["Permainan", "Kebugaran", "Kesehatan"],
    ikon: "piala", warna: "#16A34A",
    link: "https://maswahid05.github.io/Mpisemester1kelas8/"
  },
  {
    kelas: 9, semester: 1, jenjang: "SMP",
    judul: "Permainan, Silat & Atletik, Senam & Kebugaran",
    sub: "Rangkuman Materi Semester 1",
    ringkas: "Sepak bola, basket, bola tangan, voli, bulu tangkis, tenis meja, pencak silat, lari jarak menengah, jalan cepat, senam lantai, dan program kebugaran.",
    topik: ["Permainan", "Senam", "Kebugaran"],
    ikon: "piala", warna: "#C62828",
    link: "https://maswahid05.github.io/Mpisemester1kelas9/"
  },

  /* ---------- SEMESTER 2 (Genap) kelas 1-9, per bab buku Kemendikdasmen ---------- */
  {
    kelas: 1, semester: 2, jenjang: "SD",
    judul: "Ayo, Main Bersama!",
    sub: "Bab 4 · Bermain Bersama",
    ringkas: "Bermain itu seru kalau kita menaati aturan, bergiliran, dan bekerja sama. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Kerja Sama"],
    ikon: "piala", warna: "#E8406A",
    link: "https://maswahid05.github.io/Mpibab4kelas1/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 1, semester: 2, jenjang: "SD",
    judul: "Aku Sehat, Aku Bugar!",
    sub: "Bab 5 · Sehat dan Bugar",
    ringkas: "Ayo bergerak supaya jantung sehat, otot kuat, dan badan lincah! Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Kebugaran"],
    ikon: "jantung", warna: "#0EA371",
    link: "https://maswahid05.github.io/Mpibab5kelas1/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 1, semester: 2, jenjang: "SD",
    judul: "Bersih, Sehat, dan Aman!",
    sub: "Bab 6 · Sehat dan Aman",
    ringkas: "Belajar menjaga badan bersih, hidup sehat, dan tetap aman di jalan dan di air. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 6", "Kebersihan Diri", "Keselamatan"],
    ikon: "jantung", warna: "#1597D6",
    link: "https://maswahid05.github.io/Mpibab6kelas1/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 2, semester: 2, jenjang: "SD",
    judul: "Pilih Makanan Sehatmu!",
    sub: "Bab 4 · Pilih Makanan Sehatmu",
    ringkas: "Kenali makanan sehat, isi piringmu dengan benar, dan baca kemasan sebelum jajan. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Gizi"],
    ikon: "jantung", warna: "#2FA84F",
    link: "https://maswahid05.github.io/Mpibab4kelas2/"
  },
  {
    kelas: 2, semester: 2, jenjang: "SD",
    judul: "Bergerak dengan Aman!",
    sub: "Bab 5 · Bergerak dengan Aman",
    ringkas: "Bermain seru dan aman di sekolah, di rumah, dan di taman. Tahu juga cara menolong saat terluka. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Keselamatan"],
    ikon: "lari", warna: "#F2761B",
    link: "https://maswahid05.github.io/Mpibab5kelas2/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 3, semester: 2, jenjang: "SD",
    judul: "Tim Hebat, Kompak Bergerak!",
    sub: "Bab 3 · Tim Hebat, Kompak Bergerak!",
    ringkas: "Bergerak berirama, mencoba senam lantai dengan aman, lalu membuat kreasi gerak bersama tim. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 3", "Gerak Berirama", "Senam"],
    ikon: "lari", warna: "#8E44EC",
    link: "https://maswahid05.github.io/Mpitimkompakkelas3/"
  },
  {
    kelas: 3, semester: 2, jenjang: "SD",
    judul: "Aktif dan Sehat Setiap Hari!",
    sub: "Bab 4 · Aktif dan Sehat Setiap Hari",
    ringkas: "Naik level lewat sirkuit, permainan lompat, memukul bola, dan permainan bolbes. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Kebugaran", "Permainan"],
    ikon: "jam", warna: "#F2541B",
    link: "https://maswahid05.github.io/Mpibab4kelas3/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 3, semester: 2, jenjang: "SD",
    judul: "Yuk, Jaga Tubuh!",
    sub: "Bab 5 · Yuk, Jaga Tubuh!",
    ringkas: "Kenali kebiasaan tidak sehat, pilih makanan bergizi, dan rawat cedera ringan. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Gizi", "Cedera Ringan"],
    ikon: "jantung", warna: "#16A34A",
    link: "https://maswahid05.github.io/Mpibab5kelas3/"
  },
  {
    kelas: 4, semester: 2, jenjang: "SD",
    judul: "Hidup yang Menyehatkan",
    sub: "Bab 5 · Hidup yang Menyehatkan",
    ringkas: "Atur waktu layar, pilih makanan bergizi, dan tangani cedera ringan dengan benar. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Gizi", "Cedera Ringan"],
    ikon: "jantung", warna: "#0F9D8A",
    link: "https://maswahid05.github.io/Mpibab5kelas4/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 5, semester: 2, jenjang: "SD",
    judul: "Seru Bergerak di Komunitas",
    sub: "Bab 4 · Komunitas Kesehatan",
    ringkas: "Ikut komunitas, bergerak bersama, dan rasakan manfaatnya bagi kesehatan mental. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Kerja Sama", "Kebugaran"],
    ikon: "piala", warna: "#1565C0",
    link: "https://maswahid05.github.io/Mpibab4kelas5/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 5, semester: 2, jenjang: "SD",
    judul: "Menjadi Sehat dan Aktif",
    sub: "Bab 5 · Menjadi Sehat dan Aktif",
    ringkas: "Seimbangkan hidup di era digital, baca label gizi, dan penuhi gizi harianmu. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Gizi"],
    ikon: "jantung", warna: "#D9480F",
    link: "https://maswahid05.github.io/Mpibab5kelas5/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 6, semester: 2, jenjang: "SD",
    judul: "Bahan Bakar untuk Bergerak",
    sub: "Bab 4 · Makanan Sehat: Bahan Bakar untuk Bergerak",
    ringkas: "Makanan adalah bahan bakar tubuh. Susun Isi Piringku dan jadilah ahli gizi cilik. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Gizi"],
    ikon: "jantung", warna: "#C2410C",
    link: "https://maswahid05.github.io/Mpimakanansehatkelas6/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 6, semester: 2, jenjang: "SD",
    judul: "Pahlawan Cilik Siap Menolong!",
    sub: "Bab 5 · Pahlawan Cilik: Siap Menolong dan Jaga Diri",
    ringkas: "Kenali cedera, lakukan pertolongan pertama dengan RICE, dan tahu kapan memanggil bantuan. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Pertolongan Pertama"],
    ikon: "jantung", warna: "#C8102E",
    link: "https://maswahid05.github.io/Mpibab5kelas6/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 7, semester: 2, jenjang: "SMP",
    judul: "Kerja Sama dalam Sebuah Tim",
    sub: "Bab 4 · Kerja Sama dalam Sebuah Tim",
    ringkas: "Bangun kohesi tim, pahami peran, susun taktik, dan kelola emosi saat bertanding. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Kerja Sama", "Taktik"],
    ikon: "piala", warna: "#1F4E9E",
    link: "https://maswahid05.github.io/Mpibab4kelas7/"
  },
  {
    kelas: 7, semester: 2, jenjang: "SMP",
    judul: "Membugarkan Tubuh",
    sub: "Bab 5 · Membugarkan Tubuh",
    ringkas: "Ukur kebugaran, atur intensitas latihan, dan pahami reaksi tubuh saat bergerak. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Kebugaran"],
    ikon: "jantung", warna: "#B4232A",
    link: "https://maswahid05.github.io/Mpibab5kelas7/"
  },
  {
    kelas: 7, semester: 2, jenjang: "SMP",
    judul: "Memilih Hidup Sehat",
    sub: "Bab 6 · Memilih Hidup Sehat",
    ringkas: "Kenali risiko gaya hidup, atur penggunaan ponsel, dan rancang rencana aktivitas pribadimu. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 6", "Kebugaran", "Hidup Sehat"],
    ikon: "jam", warna: "#0F7A5A",
    link: "https://maswahid05.github.io/Mpibab6kelas7/"
  },
  {
    kelas: 8, semester: 2, jenjang: "SMP",
    judul: "Modifikasi, Fair Play, dan Partisipasi",
    sub: "Bab 4 · Modifikasi, Fair Play, dan Partisipasi",
    ringkas: "Rancang permainan modifikasi yang adil, terapkan fair play, dan ajak semua ikut serta. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Fair Play"],
    ikon: "piala", warna: "#5B2A86",
    link: "https://maswahid05.github.io/Mpibab4kelas8/"
  },
  {
    kelas: 8, semester: 2, jenjang: "SMP",
    judul: "Alam untuk Aktivitas Jasmani",
    sub: "Bab 5 · Alam untuk Aktivitas Jasmani",
    ringkas: "Bergerak di alam terbuka: manfaatnya, jenis kegiatannya, perlengkapan, dan cara tetap aman. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Aktivitas Luar Ruang"],
    ikon: "lari", warna: "#2E7D32",
    link: "https://maswahid05.github.io/Mpibab5kelas8/"
  },
  {
    kelas: 8, semester: 2, jenjang: "SMP",
    judul: "Gizi dan Makanan",
    sub: "Bab 6 · Gizi dan Makanan",
    ringkas: "Kenali kandungan makanan, hitung kalori harian, dan susun menu Isi Piringku. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 6", "Gizi"],
    ikon: "jantung", warna: "#D9480F",
    link: "https://maswahid05.github.io/Mpibab6kelas8/"
  },
  {
    kelas: 9, semester: 2, jenjang: "SMP",
    judul: "Pencegahan Perilaku Sedenter",
    sub: "Bab 4 · Pencegahan Perilaku Sedenter",
    ringkas: "Kenali perilaku sedenter, ukur waktu dudukmu, dan rancang jeda gerak yang nyata. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 4", "Kebugaran", "Hidup Sehat"],
    ikon: "jam", warna: "#0B6E75",
    link: "https://maswahid05.github.io/Mpibab4kelas9/"
  },
  {
    sembunyi: true, /* menunggu terbit */ kelas: 9, semester: 2, jenjang: "SMP",
    judul: "Pertolongan Pertama dalam Aktivitas Jasmani",
    sub: "Bab 5 · Pertolongan Pertama dalam Aktivitas Jasmani",
    ringkas: "Kuasai prinsip P3K, cegah dan kenali cedera, lalu berlatih lewat simulasi. Materi bergambar 3D, permainan, dan kuis acak.",
    topik: ["Bab 5", "Pertolongan Pertama"],
    ikon: "jantung", warna: "#C1121F",
    link: "https://maswahid05.github.io/Mpibab5kelas9/"
  }
];
