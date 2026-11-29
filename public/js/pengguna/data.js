/* =========================================================
   DATA DUMMY — sementara sebelum ada backend/API.
   ========================================================= */

const DEFAULT_USER = {
  nama: "Ayu Lestari",
  jabatan: "UI/UX Designer",
  role: "karyawan",          // "karyawan" | "admin"
  idKaryawan: "HDR-024",
  email: "ayu.lestari@hadira.id",
  telepon: "0812 3456 7890",
  tanggalLahir: "1998-05-15",
  jenisKelamin: "Perempuan",
  alamat: "Jl. Melati No. 24, Jakarta Selatan",
  departemen: "Produk & Desain",
  lokasi: "Kantor Pusat, Jakarta",
  tanggalBergabung: "2024-01-12",
  jadwal: "Senin – Jumat · 08:00 – 17:00",
  sisaCuti: 8,
  passwordDiubah: "2026-09-12",
  foto: null,
};

/* Riwayat absensi Oktober 2026 (tanggal format YYYY-MM-DD) */
const RIWAYAT = [
  { tanggal: "2026-10-26", masuk: "08:00", pulang: null,    status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-23", masuk: "07:54", pulang: "17:02", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-22", masuk: "08:18", pulang: "17:10", status: "terlambat", ket: "Kantor" },
  { tanggal: "2026-10-21", masuk: null,    pulang: null,    status: "izin",      ket: "Keperluan keluarga" },
  { tanggal: "2026-10-20", masuk: "07:58", pulang: "17:05", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-19", masuk: "07:50", pulang: "17:00", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-16", masuk: "07:56", pulang: "17:03", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-15", masuk: "08:12", pulang: "17:08", status: "terlambat", ket: "Kantor" },
  { tanggal: "2026-10-14", masuk: "07:52", pulang: "17:01", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-13", masuk: "07:47", pulang: "17:04", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-12", masuk: "07:55", pulang: "17:00", status: "hadir",     ket: "WFH" },
  { tanggal: "2026-10-09", masuk: "07:59", pulang: "17:06", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-08", masuk: "07:51", pulang: "17:02", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-07", masuk: "07:57", pulang: "17:00", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-06", masuk: "07:49", pulang: "17:03", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-05", masuk: "07:53", pulang: "17:05", status: "hadir",     ket: "WFH" },
  { tanggal: "2026-10-02", masuk: "07:58", pulang: "17:01", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-10-01", masuk: "07:50", pulang: "17:00", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-09-30", masuk: "07:55", pulang: "17:02", status: "hadir",     ket: "Kantor" },
  { tanggal: "2026-09-29", masuk: "08:09", pulang: "17:04", status: "terlambat", ket: "Kantor" },
  { tanggal: "2026-09-28", masuk: "07:52", pulang: "17:00", status: "hadir",     ket: "Kantor" },
];

/* Daftar karyawan (48 orang). 6 pertama sama dengan desain. */
const KARYAWAN = (() => {
  const list = [
    { nama: "Ayu Lestari",   email: "ayu.lestari@hadira.id",   departemen: "Produk & Desain", jabatan: "UI/UX Designer",     status: "aktif" },
    { nama: "Budi Santoso",  email: "budi.santoso@hadira.id",  departemen: "Teknologi",       jabatan: "Frontend Developer", status: "aktif" },
    { nama: "Citra Anindya", email: "citra.anindya@hadira.id", departemen: "Human Resources", jabatan: "HR Specialist",      status: "aktif" },
    { nama: "Dimas Pratama", email: "dimas.pratama@hadira.id", departemen: "Pemasaran",       jabatan: "Content Strategist", status: "aktif" },
    { nama: "Nadia Putri",   email: "nadia.putri@hadira.id",   departemen: "Keuangan",        jabatan: "Finance Officer",    status: "nonaktif" },
    { nama: "Rizky Ramadhan",email: "rizky.ramadhan@hadira.id",departemen: "Teknologi",       jabatan: "Backend Developer",  status: "aktif" },
  ];
  const depan = ["Eka","Fajar","Gita","Hendra","Indah","Joko","Kirana","Lukman","Maya","Nanda","Oki","Putri","Raka","Sari","Teguh","Umi","Vina","Wahyu","Yoga","Zahra","Agus","Bella","Candra","Dewi","Erik","Fitri","Galih","Hana","Irfan","Jihan","Kevin","Laras","Mira","Nico","Olivia","Panji","Rani","Satria","Tari","Utami","Wulan","Yusuf"];
  const belakang = ["Saputra","Wijaya","Kusuma","Nugroho","Permata","Hidayat","Siregar","Lubis","Halim","Rahma","Setiawan","Anggraini"];
  const posisi = [
    ["Teknologi", "Software Engineer"], ["Teknologi", "QA Engineer"], ["Produk & Desain", "Product Manager"],
    ["Produk & Desain", "Graphic Designer"], ["Pemasaran", "Digital Marketer"], ["Keuangan", "Accountant"],
    ["Human Resources", "Recruiter"], ["Operasional", "Operations Staff"],
  ];
  depan.forEach((d, i) => {
    const b = belakang[i % belakang.length];
    const [dept, jab] = posisi[i % posisi.length];
    list.push({
      nama: `${d} ${b}`,
      email: `${d}.${b}`.toLowerCase() + "@hadira.id",
      departemen: dept, jabatan: jab,
      status: i === 17 ? "nonaktif" : "aktif",
    });
  });
  return list.map((k, i) => ({ id: "HDR-" + String(i + 1).padStart(3, "0"), ...k }));
})();
