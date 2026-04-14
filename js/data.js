/* ============================================
   MOCK DATA — Al-Hidayah Portal
   ============================================ */

const NEWS_DATA = [
  {
    id: 1,
    title: "Pengajian Akbar Memperingati Isra Mi'raj Nabi Muhammad SAW 1447 H",
    excerpt: "DPD Pengajian Al-Hidayah Kabupaten Jember mengadakan pengajian akbar dalam rangka memperingati Isra Mi'raj Nabi Muhammad SAW yang dihadiri lebih dari 500 jamaah.",
    content: `<p>Alhamdulillah, DPD Pengajian Al-Hidayah Kabupaten Jember berhasil menyelenggarakan Pengajian Akbar dalam rangka memperingati Isra Mi'raj Nabi Muhammad SAW 1447 H yang berlangsung di Masjid Agung Baitul Amin Jember.</p>
    <p>Acara yang digelar pada hari Minggu ini dihadiri oleh lebih dari 500 jamaah dari berbagai penjuru Kabupaten Jember. Ustadz Dr. H. Ahmad Fauzi, M.Ag. selaku pemateri utama menyampaikan hikmah perjalanan Isra Mi'raj dan relevansinya dengan kehidupan umat Islam di era modern.</p>
    <blockquote>"Isra Mi'raj mengajarkan kita tentang ketaatan, kesabaran, dan kekuatan iman. Peristiwa agung ini menjadi pengingat bahwa tidak ada yang mustahil bagi Allah SWT," ujar Ustadz Ahmad Fauzi.</blockquote>
    <h2>Rangkaian Acara</h2>
    <p>Kegiatan dimulai pukul 08.00 WIB dengan pembacaan Al-Quran dan shalawat nabi. Dilanjutkan dengan sambutan dari Ketua DPD Al-Hidayah Kabupaten Jember, H. Muhammad Ridwan, S.Pd.I., yang menyampaikan rasa syukur atas antusiasme jamaah.</p>
    <p>Selain ceramah utama, acara juga dimeriahkan dengan penampilan grup hadrah Al-Hidayah dan pembagian doorprize bagi jamaah yang hadir.</p>`,
    category: "Pengajian",
    date: "2026-02-15",
    author: "Admin Al-Hidayah",
    image: null,
    featured: true,
    readTime: "5 menit"
  },
  {
    id: 2,
    title: "Program Santunan Anak Yatim dan Dhuafa Ramadhan 1447 H",
    excerpt: "Al-Hidayah Jember menyalurkan santunan kepada 200 anak yatim dan 100 keluarga dhuafa di seluruh wilayah Kabupaten Jember.",
    content: `<p>Dalam rangka menyambut bulan suci Ramadhan 1447 H, DPD Pengajian Al-Hidayah Kabupaten Jember menggelar program santunan bagi anak yatim dan kaum dhuafa.</p>
    <p>Total sebanyak 200 anak yatim dan 100 keluarga dhuafa dari 5 kecamatan di Kabupaten Jember menerima santunan berupa sembako, uang tunai, dan perlengkapan sekolah.</p>
    <h2>Rincian Bantuan</h2>
    <ul>
      <li>Paket sembako senilai Rp 500.000 per keluarga</li>
      <li>Santunan tunai untuk anak yatim</li>
      <li>Perlengkapan sekolah untuk anak-anak</li>
      <li>Baju baru untuk menyambut Hari Raya</li>
    </ul>
    <p>Program ini merupakan wujud kepedulian organisasi terhadap sesama, khususnya mereka yang membutuhkan di bulan penuh berkah ini.</p>`,
    category: "Sosial",
    date: "2026-03-01",
    author: "Bidang Sosial",
    image: null,
    featured: false,
    readTime: "4 menit"
  },
  {
    id: 3,
    title: "Pelatihan Tahsin dan Tahfizh Al-Quran untuk Remaja Jember",
    excerpt: "Program pelatihan membaca dan menghafal Al-Quran dengan metode modern untuk generasi muda Jember yang diikuti oleh 150 peserta.",
    content: `<p>DPD Pengajian Al-Hidayah Kabupaten Jember meluncurkan program pelatihan Tahsin dan Tahfizh Al-Quran yang ditujukan khusus untuk remaja usia 13-21 tahun.</p>
    <p>Program yang berlangsung selama 3 bulan ini menggunakan metode pembelajaran modern yang menggabungkan teknik klasik dengan pendekatan teknologi digital.</p>
    <h2>Metode Pembelajaran</h2>
    <p>Peserta akan diajarkan cara membaca Al-Quran dengan tajwid yang benar (tahsin) serta teknik menghafal (tahfizh) yang efektif. Setiap peserta mendapatkan akses ke aplikasi pembelajaran digital sebagai media pendukung.</p>
    <p>Program ini dibimbing oleh 10 ustadz/ustadzah yang berpengalaman dan bersertifikat sanad Al-Quran.</p>`,
    category: "Pendidikan",
    date: "2026-02-20",
    author: "Bidang Pendidikan",
    image: null,
    featured: false,
    readTime: "3 menit"
  },
  {
    id: 4,
    title: "Safari Dakwah Ramadhan: Menebarkan Kebaikan di Pelosok Jember",
    excerpt: "Tim dakwah Al-Hidayah mengunjungi 20 musholla dan masjid di daerah terpencil Kabupaten Jember selama bulan Ramadhan.",
    content: `<p>Safari Dakwah Ramadhan 1447 H menjadi program unggulan DPD Pengajian Al-Hidayah Kabupaten Jember. Tim dakwah yang terdiri dari 15 mubaligh mengunjungi 20 musholla dan masjid di daerah terpencil Kabupaten Jember.</p>
    <p>Program ini bertujuan untuk menyebarkan syiar Islam dan memberikan pencerahan keagamaan kepada masyarakat yang minim akses terhadap kajian keislaman.</p>
    <h2>Wilayah yang Dikunjungi</h2>
    <p>Tim dakwah menjangkau wilayah-wilayah di Kecamatan Silo, Tempurejo, Kalisat, Sukowono, dan Jelbuk. Di setiap lokasi, tim memberikan ceramah, kajian kitab, dan diskusi interaktif bersama masyarakat.</p>`,
    category: "Pengajian",
    date: "2026-03-10",
    author: "Tim Dakwah",
    image: null,
    featured: false,
    readTime: "4 menit"
  },
  {
    id: 5,
    title: "Bakti Sosial: Operasi Katarak Gratis bagi Warga Kurang Mampu",
    excerpt: "Al-Hidayah bekerja sama dengan RS Bina Sehat menyelenggarakan operasi katarak gratis untuk 50 pasien dari keluarga kurang mampu.",
    content: `<p>DPD Pengajian Al-Hidayah Kabupaten Jember bekerja sama dengan Rumah Sakit Bina Sehat Jember menyelenggarakan program operasi katarak gratis bagi warga kurang mampu.</p>
    <p>Sebanyak 50 pasien dari berbagai kecamatan di Kabupaten Jember mendapatkan layanan operasi katarak secara cuma-cuma. Program ini merupakan bagian dari komitmen organisasi dalam bidang kesehatan masyarakat.</p>
    <h2>Prosedur Pelaksanaan</h2>
    <p>Sebelum operasi, seluruh pasien menjalani screening kesehatan menyeluruh untuk memastikan kesiapan mereka. Tim medis yang terdiri dari dokter spesialis mata berpengalaman melakukan operasi dengan teknologi phacoemulsification terkini.</p>`,
    category: "Sosial",
    date: "2026-01-25",
    author: "Bidang Sosial",
    image: null,
    featured: false,
    readTime: "3 menit"
  },
  {
    id: 6,
    title: "Wisuda Santri Tahfizh: 30 Penghafal Al-Quran Baru dari Jember",
    excerpt: "Tiga puluh santri binaan Al-Hidayah berhasil menyelesaikan hafalan 30 juz Al-Quran dan diwisuda dalam acara yang penuh haru.",
    content: `<p>Momen membanggakan kembali diukir oleh DPD Pengajian Al-Hidayah Kabupaten Jember dengan diwisudanya 30 santri yang telah menyelesaikan hafalan 30 juz Al-Quran.</p>
    <p>Acara wisuda yang digelar di Aula Pemkab Jember ini dihadiri oleh Bupati Jember, Ketua DPRD, serta para tokoh agama dan masyarakat.</p>
    <p>Para wisudawan merupakan peserta program Tahfizh intensif yang telah berjalan selama 2 tahun. Mereka berasal dari berbagai latar belakang, mulai dari pelajar SMA hingga mahasiswa.</p>`,
    category: "Pendidikan",
    date: "2026-03-20",
    author: "Bidang Pendidikan",
    image: null,
    featured: false,
    readTime: "4 menit"
  },
  {
    id: 7,
    title: "Buka Puasa Bersama 1000 Jamaah di Alun-Alun Jember",
    excerpt: "DPD Al-Hidayah mengadakan buka puasa bersama yang dihadiri 1000 jamaah dengan menu makanan bergizi dan ceramah Ramadhan.",
    content: `<p>Suasana hangat penuh kebersamaan menyelimuti Alun-Alun Jember saat DPD Pengajian Al-Hidayah Kabupaten Jember menggelar acara Buka Puasa Bersama yang dihadiri oleh sekitar 1000 jamaah.</p>
    <p>Acara yang berlangsung pada pertengahan Ramadhan ini menjadi momen silaturahmi yang mempererat ukhuwah islamiyah antar jamaah dari berbagai kecamatan di Kabupaten Jember.</p>
    <h2>Menu dan Persiapan</h2>
    <p>Panitia menyiapkan 1000 porsi makanan bergizi yang dimasak oleh tim katering profesional. Menu yang disajikan meliputi nasi kotak lengkap dengan lauk pauk, ta'jil, dan air mineral.</p>`,
    category: "Ramadhan",
    date: "2026-03-15",
    author: "Panitia Ramadhan",
    image: null,
    featured: false,
    readTime: "3 menit"
  },
  {
    id: 8,
    title: "Seminar Parenting Islami: Mendidik Anak di Era Digital",
    excerpt: "Seminar yang menghadirkan pakar pendidikan anak dan psikolog untuk membahas tantangan mendidik anak Muslim di era digital.",
    content: `<p>DPD Pengajian Al-Hidayah Kabupaten Jember menyelenggarakan Seminar Parenting Islami bertema "Mendidik Anak Muslim di Era Digital" yang dihadiri oleh 300 peserta dari kalangan orang tua dan pendidik.</p>
    <p>Seminar ini menghadirkan dua narasumber utama yaitu Dr. Hj. Siti Aminah, M.Psi. (Psikolog Anak) dan Ustadz H. Imam Syafi'i, Lc., M.A. (Pakar Pendidikan Islam).</p>
    <h2>Materi Utama</h2>
    <ul>
      <li>Memahami perkembangan psikologi anak di era digital</li>
      <li>Strategi parenting berbasis nilai-nilai Islam</li>
      <li>Mengelola screen time anak dengan bijak</li>
      <li>Membangun komunikasi efektif dengan anak</li>
    </ul>`,
    category: "Pendidikan",
    date: "2026-01-10",
    author: "Bidang Pendidikan",
    image: null,
    featured: false,
    readTime: "5 menit"
  },
  {
    id: 9,
    title: "Tabligh Akbar Menyambut Tahun Baru Islam 1448 H",
    excerpt: "Acara tabligh akbar menyambut tahun baru Hijriyah yang dipenuhi oleh ribuan jamaah dari seluruh Kabupaten Jember.",
    content: `<p>Memasuki tahun baru Islam 1448 H, DPD Pengajian Al-Hidayah Kabupaten Jember menggelar Tabligh Akbar di Lapangan Jember Sport Garden dengan mengundang penceramah nasional.</p>
    <p>Ribuan jamaah memadati lokasi acara untuk mendengarkan tausiyah tentang muhasabah diri dan memperbarui semangat keimanan di tahun baru Hijriyah.</p>`,
    category: "Pengajian",
    date: "2025-12-20",
    author: "Admin Al-Hidayah",
    image: null,
    featured: false,
    readTime: "3 menit"
  }
];

const GALLERY_DATA = [
  {
    id: 1,
    title: "Pengajian Akbar Isra Mi'raj 1447 H",
    event: "Pengajian Akbar",
    date: "2026-02-15",
    image: null,
    color: "#2E7D32"
  },
  {
    id: 2,
    title: "Santunan Anak Yatim Ramadhan",
    event: "Santunan",
    date: "2026-03-01",
    image: null,
    color: "#F9A825"
  },
  {
    id: 3,
    title: "Pelatihan Tahsin Al-Quran",
    event: "Pendidikan",
    date: "2026-02-20",
    image: null,
    color: "#43A047"
  },
  {
    id: 4,
    title: "Safari Dakwah ke Pelosok Desa",
    event: "Safari Dakwah",
    date: "2026-03-10",
    image: null,
    color: "#1B5E20"
  },
  {
    id: 5,
    title: "Operasi Katarak Gratis",
    event: "Bakti Sosial",
    date: "2026-01-25",
    image: null,
    color: "#66BB6A"
  },
  {
    id: 6,
    title: "Wisuda Tahfizh 30 Juz",
    event: "Pendidikan",
    date: "2026-03-20",
    image: null,
    color: "#FFD54F"
  },
  {
    id: 7,
    title: "Buka Puasa Bersama 1000 Jamaah",
    event: "Ramadhan",
    date: "2026-03-15",
    image: null,
    color: "#2E7D32"
  },
  {
    id: 8,
    title: "Seminar Parenting Islami",
    event: "Pendidikan",
    date: "2026-01-10",
    image: null,
    color: "#F9A825"
  },
  {
    id: 9,
    title: "Silaturahmi Antar Pengurus",
    event: "Organisasi",
    date: "2026-01-05",
    image: null,
    color: "#43A047"
  },
  {
    id: 10,
    title: "Kegiatan Gotong Royong Masjid",
    event: "Bakti Sosial",
    date: "2025-12-28",
    image: null,
    color: "#1B5E20"
  },
  {
    id: 11,
    title: "Lomba Dai Cilik Se-Jember",
    event: "Pendidikan",
    date: "2025-12-15",
    image: null,
    color: "#66BB6A"
  },
  {
    id: 12,
    title: "Kajian Subuh Berjamaah",
    event: "Pengajian Akbar",
    date: "2025-12-10",
    image: null,
    color: "#FFD54F"
  }
];

const VIDEO_DATA = [
  {
    id: 1,
    title: "Pengajian Akbar Isra Mi'raj 1447 H - Highlight",
    date: "2026-02-16",
    embedId: "dQw4w9WgXcQ",
    event: "Pengajian Akbar"
  },
  {
    id: 2,
    title: "Dokumentasi Santunan Anak Yatim Ramadhan 1447 H",
    date: "2026-03-02",
    embedId: "dQw4w9WgXcQ",
    event: "Santunan"
  },
  {
    id: 3,
    title: "Wisuda Santri Tahfizh - Momen Haru Para Penghafal Quran",
    date: "2026-03-21",
    embedId: "dQw4w9WgXcQ",
    event: "Pendidikan"
  },
  {
    id: 4,
    title: "Buka Puasa Bersama 1000 Jamaah di Alun-Alun Jember",
    date: "2026-03-16",
    embedId: "dQw4w9WgXcQ",
    event: "Ramadhan"
  }
];

const ORG_DATA = {
  name: "DPD Pengajian Al-Hidayah",
  region: "Kabupaten Jember",
  fullName: "Dewan Pimpinan Daerah Pengajian Al-Hidayah Kabupaten Jember",
  established: "2010",
  description: "DPD Pengajian Al-Hidayah Kabupaten Jember adalah organisasi keagamaan yang bergerak dalam bidang dakwah, pendidikan, dan sosial kemasyarakatan. Berdiri sejak tahun 2010, organisasi ini telah menjadi wadah silaturahmi dan pembinaan keagamaan bagi masyarakat Muslim di Kabupaten Jember dan sekitarnya.",
  shortDesc: "Organisasi keagamaan yang bergerak dalam bidang dakwah, pendidikan, dan sosial kemasyarakatan di Kabupaten Jember, Jawa Timur.",
  visi: "Menjadi organisasi dakwah terdepan dalam membina masyarakat yang beriman, berilmu, dan berakhlak mulia di Kabupaten Jember.",
  misi: [
    "Menyelenggarakan kegiatan pengajian dan kajian keislaman secara rutin dan berkualitas.",
    "Meningkatkan kualitas pendidikan agama melalui program tahsin, tahfizh, dan pelatihan dai.",
    "Melaksanakan program sosial dan pemberdayaan masyarakat untuk kesejahteraan umat.",
    "Membangun jaringan silaturahmi antar jamaah, tokoh agama, dan pemangku kepentingan.",
    "Mengembangkan media dakwah digital untuk menjangkau masyarakat lebih luas.",
    "Memupuk semangat ukhuwah islamiyah dan gotong royong di tengah masyarakat."
  ],
  sejarah: "Pengajian Al-Hidayah bermula dari sebuah kelompok pengajian kecil yang didirikan oleh beberapa tokoh agama di Kabupaten Jember pada tahun 2010. Bermula dari musholla kecil di Kecamatan Kaliwates, pengajian ini terus berkembang hingga memiliki cabang di 15 kecamatan. Pada tahun 2015, secara resmi dibentuk Dewan Pimpinan Daerah (DPD) yang menaungi seluruh kegiatan pengajian Al-Hidayah di Kabupaten Jember. Hingga saat ini, organisasi telah memiliki lebih dari 5.000 jamaah aktif dan terus bertumbuh.",
  stats: {
    members: "5,000+",
    branches: "15",
    events: "200+",
    beneficiaries: "10,000+"
  }
};

const TEAM_DATA = [
  { name: "H. Muhammad Ridwan, S.Pd.I.", role: "Ketua DPD", initials: "MR" },
  { name: "Drs. H. Ahmad Sholeh, M.Ag.", role: "Wakil Ketua", initials: "AS" },
  { name: "Hj. Siti Fatimah, S.Ag.", role: "Sekretaris", initials: "SF" },
  { name: "H. Abdul Aziz, SE.", role: "Bendahara", initials: "AA" },
  { name: "Ustadz Imam Syafi'i, Lc.", role: "Ketua Bidang Dakwah", initials: "IS" },
  { name: "Dr. Hj. Nurul Hidayah", role: "Ketua Bidang Pendidikan", initials: "NH" },
  { name: "H. Moch. Toha, S.Sos.", role: "Ketua Bidang Sosial", initials: "MT" },
  { name: "Ir. H. Bambang Sutrisno", role: "Ketua Bidang Humas", initials: "BS" }
];

const CONTACT_DATA = {
  address: "Jl. KH. Wahid Hasyim No. 45, Kaliwates, Kabupaten Jember, Jawa Timur 68131",
  phone: "+62 331 123456",
  whatsapp: "+62 812-3456-7890",
  email: "info@alhidayahjember.or.id",
  website: "www.alhidayahjember.or.id",
  socials: {
    facebook: "AlHidayahJember",
    instagram: "@alhidayah.jember",
    youtube: "Al-Hidayah Jember",
    tiktok: "@alhidayahjbr"
  },
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15803.773847308898!2d113.6873073!3d-8.1724811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd693b0ecfc5b63%3A0x4027a76e3531230!2sJember%2C+Kabupaten+Jember%2C+Jawa+Timur!5e0!3m2!1sen!2sid!4v1609459200000!5m2!1sen!2sid"
};

const CATEGORIES = ["Semua", "Pengajian", "Sosial", "Pendidikan", "Ramadhan"];
const GALLERY_EVENTS = ["Semua", "Pengajian Akbar", "Santunan", "Pendidikan", "Safari Dakwah", "Bakti Sosial", "Ramadhan", "Organisasi"];
