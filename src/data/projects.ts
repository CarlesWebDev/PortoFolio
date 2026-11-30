import Tabungan from "../assets/Tabungan.png";
import BLOGFY from "../assets/BLOGFY.jpg";
import STI from "../assets/STI.png";
import AAP from "../assets/AAP.png";
import TIM from "../assets/TIM.png";
import CorelevDigital from "../assets/CorelevDigital.png";
import MobileApps from "../assets/MobileApps.png";
import SIPASAR from "../assets/SIPASAR.png";
import FrontendV2 from "../assets/FrontendV2.png";

export type Project = {
  slug: string;
  summary?: string;
  number: string;
  name: string;
  year: string;
  category: string;
  problem: string;
  solution?: string;
  role: string;
  result: string;
  stack: string[];
  image?: string;
  gallery?: string[];
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "corelev-digital",
    number: "01",
    name: "Corelev Digital",
    year: "2026",
    category: "Website Agensi",
    problem:
      "Agensi butuh website utama yang bisa nyambung langsung dengan calon klien tanpa bikin mereka repot.",
    role: "Saya desain halamannya, pasang live chat, dan tombol WhatsApp yang jalan mulus di HP Android.",
    image: CorelevDigital,
    result:
      "Website agensi live dengan live chat aktif dan tombol WhatsApp yang bisa diklik langsung dari HP Android, jadi calon klien nyambung tanpa lewat form panjang.",
    stack: ["Go (Gin)", "Next.js", "Tailwind CSS", "PostgreSQL"],
    live: "https://www.corelevdigital.web.id/",
  },
  {
    slug: "kaspro",
    number: "02",
    name: "Kaspro",
    year: "2026",
    category: "Tools Internal",
    problem:
      "Nyatet pengeluaran dan ngitung belanjaan manual itu rawan salah hitung dan gampang lupa.",
    role: "Saya bikin aplikasi catatan belanja dan pengeluaran lengkap dengan scan struk, dashboard, riwayat, dan login JWT.",
    result:
      "Foto satu struk langsung berubah jadi baris transaksi lengkap dengan kategori, nominal, dan tanggal.",
    stack: ["Go (Gin)", "Next.js", "Tailwind CSS", "PostgreSQL"],
    live: "https://financial-app.corelevdigital.web.id/",
  },
  {
    slug: "coffee-shop-templates",
    number: "03",
    name: "Coffee Shop Templates",
    year: "2024",
    category: "Template",
    problem:
      "Kedai kopi kecil butuh landing page yang bagus tapi nggak punya developer dan nggak mau ribet dengan build step.",
    role: "Saya bikin beberapa template landing page kedai kopi dalam satu file, dengan animasi SVG dan efek scroll.",
    result:
      "Beberapa landing page kedai kopi siap pakai dalam satu file yang langsung jalan di browser tanpa install apa pun.",
    stack: ["HTML", "Tailwind CDN", "JavaScript"],
  },
  {
    slug: "edusavings",
    number: "04",
    name: "EduSavings",
    year: "2025",
    category: "Web Application",
    problem:
      "Pencatatan tabungan siswa masih manual dan nggak ada rekap statistik yang gampang dibaca.",
    role: "Saya bangun platform pengelolaan tabungan siswa dengan manajemen role, pencatatan transaksi real-time, dan riwayat terstruktur.",
    result:
      "Setiap transaksi tabungan tercatat saat itu juga, dan pihak sekolah bisa lihat rekap statistiknya tanpa hitung manual.",
    stack: ["Laravel", "Alpine.js", "MySQL", "JavaScript"],
    image: Tabungan,
    repo: "https://github.com/CarlesWebDev/Tabungan",
  },
  {
    slug: "bloggers-app",
    number: "05",
    name: "Bloggers App",
    year: "2024",
    category: "Web Platform",
    problem:
      "Proses bikin dan mengelola artikel maupun interaksi pengguna butuh satu tempat yang sederhana dan langsung jalan.",
    role: "Saya bangun aplikasi web lengkap untuk ngatur konten dan interaksi real-time.",
    result:
      "Konten dan interaksi berjalan dari satu aplikasi, dan kode sumbernya bisa dilihat publik di GitLab.",
    stack: ["Laravel", "Bootstrap", "MySQL"],
    image: BLOGFY,
    repo: "https://gitlab.com/charlesmarvin4321/blogger",
  },
  {
    slug: "sti",
    number: "06",
    name: "STI (Sentral Teknologi Integrasi)",
    year: "2025",
    category: "Corporate Website",
    problem:
      "Perusahaan sistem integrasi butuh website yang bisa menjelaskan layanannya dengan jelas ke calon klien.",
    role: "Saya bangun website perusahaan penyedia solusi sistem integrasi dan layanan digital untuk transformasi bisnis.",
    result:
      "Website perusahaan live dengan halaman layanan yang nunjukin tiap solusi dari integrasi sistem sampai transformasi digital.",
    stack: ["React", "Tailwind CSS", "Spring Boot"],
    image: STI,
    live: "https://stintegrasi.com/",
  },
  {
    slug: "aap",
    number: "07",
    name: "AAP (Ardi Arta Pratama)",
    year: "2025",
    category: "Business Solution",
    problem:
      "Bisnis butuh satu tempat digital untuk menampilkan portofolio bisnis, layanan, dan sistem komunikasi pelanggan.",
    role: "Saya kembangkan website company profile serta solusi pembayaran digital dan komunikasi terintegrasi.",
    result:
      "Portofolio bisnis, pembayaran digital, dan layanan komunikasi pelanggan berjalan rapi dan sudah live.",
    stack: ["React", "Tailwind CSS", "Spring Boot"],
    image: AAP,
    live: "https://ardiartapratama.com/",
  },
  {
    slug: "tim",
    number: "08",
    name: "TIM (Teknologi Inovasi Mandiri)",
    year: "2025",
    category: "Fintech Platform",
    problem:
      "Perusahaan teknologi finansial butuh website company profile sekaligus platform proses pinjaman yang terlacak.",
    role: "Saya bangun website company profile dan sistem terpadu untuk kebutuhan perusahaan dan lembaga keuangan.",
    result:
      "Profil perusahaan dan alur layanan terlacak dalam satu platform yang sudah live.",
    stack: ["React", "Tailwind CSS", "Zustand"],
    image: TIM,
    live: "https://timandiri.com/",
  },
  {
    slug: "sales-app",
    number: "09",
    name: "Sales App",
    year: "2025",
    category: "Mobile App",
    problem:
      "Tim penjualan lapangan butuh cara absensi, cek stok toko, dan input penjualan tanpa laporan manual yang menumpuk.",
    role: "Saya buat aplikasi mobile untuk tim sales ngatur prospek, absensi, stok toko, dan aktivitas lapangan.",
    result:
      "Tim penjualan update prospek, stok, dan laporan langsung dari HP.",
    stack: ["React Native (Expo)", "Java (Spring Boot)", "PostgreSQL", "Tailwind CSS"],
    image: MobileApps,
  },
  {
    slug: "sipasar",
    number: "10",
    name: "SIPASAR",
    year: "2026",
    category: "Management System",
    problem:
      "Keluhan sarana prasarana sekolah masuk lewat banyak jalur, jadi susah ditindaklanjuti petugas.",
    role: "Saya bikin platform pengaduan sarana prasarana sekolah biar petugas bisa ngatur keluhan dari satu tempat.",
    result:
      "Semua keluhan masuk ke satu antrean dengan status yang jelas, jadi petugas langsung tahu mana yang belum ditangani.",
    stack: ["Laravel", "Bootstrap", "MySQL", "Tailwind CSS"],
    image: SIPASAR,
    repo: "https://github.com/CarlesWebDev/SIPASAR",
  },
  {
    slug: "campus-lost-and-found",
    number: "11",
    name: "Campus Lost and Found",
    year: "2026",
    category: "Web Application",
    problem:
      "Info barang hilang di kampus sering nyebar di banyak grup chat dan susah dicari lagi.",
    role: "Saya bikin web buat lapor barang hilang dan ketemu, lengkap dengan pencarian yang ringan.",
    result:
      "Mahasiswa bisa langsung lapor atau cari barang hilang dari satu halaman yang sudah live di Vercel.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://findku-isc.vercel.app/",
    repo: "https://github.com/CarlesWebDev/Findku-isc",
  },
  {
    slug: "automated-video-gen",
    number: "12",
    name: "Automated Video Gen",
    year: "2026",
    category: "Tools Internal",
    problem:
      "Bikin video berulang manual di editor makan banyak waktu dan susah diotomatisasi.",
    role: "Saya bikin script otomasi render video pakai kode dengan Remotion dan TypeScript.",
    result:
      "Video bisa langsung di-generate lewat script dengan hasil yang konsisten.",
    stack: ["Remotion", "TypeScript", "JavaScript", "Tailwind CSS"],
    repo: "https://github.com/CarlesWebDev/createdvidwithcoding",
  },
  {
    slug: "parental-apps",
    number: "13",
    name: "ParentalApps",
    year: "2026",
    category: "Mobile App",
    problem:
      "Orang tua butuh cara mantau lokasi dan suara anak langsung tanpa bikin HP anak berat.",
    role: "Saya bangun backend dan aplikasi mobile-nya pakai React Native, WebRTC audio streaming, dan location tracking.",
    result:
      "Pantau lokasi dan dengar audio real-time langsung jalan dari aplikasi mobile dan Supabase.",
    stack: ["React Native", "Expo", "NativeWind", "WebRTC", "PostgreSQL (Supabase)"],
    repo: "https://github.com/CarlesWebDev/Parental-App-mobile-",
  },
  {
    slug: "music-player",
    number: "14",
    name: "Music Player (PWA)",
    year: "2026",
    category: "Web Application",
    problem:
      "Pemutar musik ringan di browser sering kurang nyaman dipakai di layar HP.",
    role: "Saya bikin pemutar musik PWA dengan kontrol putar yang responsif.",
    result:
      "Bisa dibuka langsung di browser atau di-install seperti aplikasi biasa di HP dan desktop.",
    stack: ["PWA", "JavaScript", "CSS"],
    live: "https://music-player-ochre-six.vercel.app",
  },
  {
    slug: "battery-health-check",
    number: "15",
    name: "Battery Health Check",
    year: "2026",
    category: "Tools Internal",
    problem:
      "Pengguna mau cek persentase dan kondisi baterai HP tanpa harus install aplikasi tambahan.",
    role: "Saya bikin utilitas web PWA yang membaca dan nampilin status baterai.",
    result:
      "Status baterai langsung kelihatan di browser dan bisa di-install sebagai PWA.",
    stack: ["PWA", "JavaScript"],
    live: "https://scratch-brown-six.vercel.app/",
  },
  {
    slug: "socratic-study-riset",
    number: "16",
    name: "Socratic Study Riset",
    year: "2026",
    category: "Web Platform",
    problem:
      "Belajar sejarah sering terasa membosankan kalau cuma baca rangkuman satu arah.",
    role: "Saya bikin platform belajar sejarah dengan AI gaya tanya-jawab Socratic lewat Google Gemini API.",
    result:
      "Pengguna belajar lewat diskusi dua arah sama AI yang terhubung ke Express.js.",
    stack: ["Express.js", "Google Gemini API", "Node.js"],
    repo: "https://github.com/CarlesWebDev/socratic-study-riset",
  },
  {
    slug: "cms-porto",
    number: "17",
    name: "CMS Portofolio",
    year: "2025",
    category: "Web Platform",
    problem:
      "Setiap mau nambah proyek atau ganti isi portofolio harus edit kode dan deploy ulang.",
    role: "Saya bikin CMS pakai Next.js dan Supabase buat ngatur proyek, sertifikat, media, dan pengaturan situs.",
    result:
      "Isi portofolio bisa diubah langsung dari dashboard admin tanpa sentuh kode lagi.",
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Supabase"],
  },
  {
    slug: "cms-tim",
    number: "18",
    name: "CMS TIM",
    year: "2025",
    category: "Management System",
    problem:
      "Tim perusahaan susah update halaman, berita, dan produk di website company profile kalau harus lewat developer.",
    role: "Saya bikin CMS web dengan backend Spring Boot dan frontend React untuk ngelola konten perusahaan.",
    result:
      "Halaman, berita, dan katalog layanan bisa di-update tim langsung dari satu dashboard.",
    stack: ["Java (Spring Boot)", "React", "Tailwind CSS", "PostgreSQL"],
  },
  {
    slug: "cekin-gu",
    number: "19",
    name: "Cekin.Gu",
    year: "2024",
    category: "Web Application",
    problem:
      "Pantau jam mengajar guru dan kelas kosong masih dicatat manual jadi gampang kelewat.",
    role: "Saya bangun aplikasi jadwal guru lengkap dengan status kelas kosong dan ekspor laporan.",
    result:
      "Jadwal mengajar dan rekap kelas kosong tercatat rapi dan siap diekspor sekolah.",
    stack: ["Laravel", "Vue.js", "Tailwind CSS", "MySQL"],
    repo: "https://gitlab.com/kelas-industri-tim-1",
  },
  {
    slug: "isc-frontend-v2",
    number: "20",
    name: "3D Interactive Portfolio (ISC)",
    year: "2026",
    category: "Web Application",
    problem:
      "Portofolio statis sering terasa datar dan belum nunjukin eksplorasi grafis 3D di browser.",
    solution:
      "Saya bikin tampilan portofolio dengan model laptop 3D di Three.js (React Three Fiber), transisi Framer Motion, dan smooth scroll Lenis.",
    role: "Saya rancang layout dark/light, objek 3D di Three.js, plus animasi scroll dan loader-nya.",
    result:
      "Objek 3D-nya bisa diputar langsung di desktop, dan tampilannya otomatis rapi saat dibuka dari HP.",
    stack: ["React 19", "Three.js", "React Three Fiber", "Tailwind CSS", "Lenis"],
    image: FrontendV2,
  },
];
