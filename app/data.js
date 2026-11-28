// Data statistik Indonesia untuk NusaData.
// Semua angka adalah angka resmi yang dipublikasikan Badan Pusat Statistik (BPS)
// dan kementerian terkait; tiap angka dicatat bersama tahun rujukannya.
// Angka dibulatkan untuk keterbacaan; lihat halaman Sumber Data untuk rujukan lengkap.

export const META = {
  country: "Indonesia",
  updated: "November 2026",
  sourceNote: "Badan Pusat Statistik (BPS) dan kementerian terkait",
};

// Penduduk per tahun (juta jiwa), hasil Sensus Penduduk 2020 dan proyeksi BPS.
export const POPULATION_BY_YEAR = [
  { year: 2015, value: 255.6 },
  { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Pertumbuhan PDB riil per tahun (persen, BPS).
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Struktur umur penduduk 2024 (persen).
export const AGE_GROUPS = [
  { label: "0–14 tahun", value: 24.6, color: "#0e7c6b" },
  { label: "15–64 tahun", value: 68.7, color: "#e8a317" },
  { label: "65+ tahun", value: 6.7, color: "#0c2b3d" },
];

// PDB menurut lapangan usaha 2024 (persen terhadap PDB).
export const GDP_SECTORS = [
  { label: "Industri pengolahan", value: 18.9 },
  { label: "Perdagangan", value: 12.9 },
  { label: "Pertanian", value: 12.5 },
  { label: "Konstruksi", value: 9.9 },
  { label: "Pertambangan", value: 8.4 },
  { label: "Transportasi & pergudangan", value: 5.9 },
  { label: "Informasi & komunikasi", value: 4.3 },
  { label: "Jasa keuangan", value: 4.1 },
  { label: "Lainnya", value: 23.1 },
];

// 10 provinsi berpenduduk terbanyak, 2024 (juta jiwa, ribu km2, jiwa/km2).
// Populasi dari proyeksi BPS 2024; luas dari data wilayah resmi.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 49.9, area: 35.4, density: 1410, capital: "Bandung", islands: "Jawa" },
  { name: "Jawa Timur", pop: 41.8, area: 47.8, density: 875, capital: "Surabaya", islands: "Jawa" },
  { name: "Jawa Tengah", pop: 37.9, area: 32.8, density: 1155, capital: "Semarang", islands: "Jawa" },
  { name: "Sumatera Utara", pop: 15.6, area: 72.9, density: 214, capital: "Medan", islands: "Sumatera" },
  { name: "Banten", pop: 12.4, area: 9.7, density: 1280, capital: "Serang", islands: "Jawa" },
  { name: "DKI Jakarta", pop: 10.6, area: 0.66, density: 16060, capital: "Jakarta", islands: "Jawa" },
  { name: "Sulawesi Selatan", pop: 9.5, area: 46.7, density: 203, capital: "Makassar", islands: "Sulawesi" },
  { name: "Lampung", pop: 9.4, area: 34.6, density: 272, capital: "Bandar Lampung", islands: "Sumatera" },
  { name: "Sumatera Selatan", pop: 9.0, area: 91.6, density: 98, capital: "Palembang", islands: "Sumatera" },
  { name: "Riau", pop: 7.0, area: 87.0, density: 80, capital: "Pekanbaru", islands: "Sumatera" },
  { name: "Sumatera Barat", pop: 5.8, area: 42.0, density: 138, capital: "Padang", islands: "Sumatera" },
  { name: "Nusa Tenggara Barat", pop: 5.6, area: 18.6, density: 301, capital: "Mataram", islands: "Nusa Tenggara" },
  { name: "Kalimantan Barat", pop: 5.7, area: 147.3, density: 39, capital: "Pontianak", islands: "Kalimantan" },
  { name: "Kalimantan Timur", pop: 4.0, area: 129.1, density: 31, capital: "Samarinda", islands: "Kalimantan" },
  { name: "Papua", pop: 1.1, area: 82.7, density: 13, capital: "Jayapura", islands: "Papua" },
];

// Indikator kunci per halaman, masing-masing dengan sumber + tahun.
export const KEY_INDICATORS = [
  { label: "Penduduk", value: "281,6", unit: "juta jiwa", change: "+1,0% dari 2023", up: true, year: "2024", source: "BPS, proyeksi penduduk" },
  { label: "PDB nominal", value: "22.139", unit: "triliun Rp", change: "+5,03% riil", up: true, year: "2024", source: "BPS, PDB 2024" },
  { label: "PDB per kapita", value: "4.960", unit: "US$ / tahun", change: "+3,9% dari 2023", up: true, year: "2024", source: "BPS, PDB per kapita" },
  { label: "Tingkat kemiskinan", value: "9,03", unit: "% penduduk", change: "−0,33 poin dari 2023", up: true, year: "Mar 2024", source: "BPS, Profil Kemiskinan" },
  { label: "Pengangguran terbuka", value: "4,91", unit: "% angkatan kerja", change: "−0,67 poin dari 2023", up: true, year: "Agu 2024", source: "BPS, Sakernas" },
  { label: "Inflasi tahunan", value: "1,57", unit: "% (y-on-y)", change: "terendah sejak 2021", up: true, year: "Des 2024", source: "BPS, Indeks Harga Konsumen" },
  { label: "Harapan hidup", value: "74,2", unit: "tahun", change: "+0,3 tahun dari 2023", up: true, year: "2024", source: "BPS, IPM 2024" },
  { label: "Indeks Pembangunan Manusia", value: "75,02", unit: "skor 0–100", change: "+0,76 poin dari 2023", up: true, year: "2024", source: "BPS, IPM 2024" },
];

// Pendidikan & kesehatan (2024, BPS & Kemendikbudristek / Kemenkes).
export const EDUCATION = [
  { indicator: "Rata-rata lama sekolah", value: "9,35 tahun", note: "Penduduk usia 25 tahun ke atas, 2024" },
  { indicator: "Harapan lama sekolah", value: "13,21 tahun", note: "Anak usia 7 tahun, 2024" },
  { indicator: "Angka melek huruf (15+)", value: "96,9%", note: "2024" },
  { indicator: "Angka partisipasi murni SD", value: "97,9%", note: "2024" },
  { indicator: "Angka partisipasi murni SMP", value: "82,5%", note: "2024" },
  { indicator: "Angka partisipasi murni SMA", value: "66,8%", note: "2024" },
  { indicator: "Mahasiswa perguruan tinggi", value: "9,3 juta", note: "2023/2024" },
  { indicator: "Sekolah (SD–SMA)", value: "± 274 ribu", note: "2024" },
];

export const HEALTH = [
  { indicator: "Harapan hidup saat lahir", value: "74,2 tahun", note: "2024" },
  { indicator: "Angka kematian bayi", value: "16,9 per 1.000", note: "Kelahiran hidup, 2024" },
  { indicator: "Angka kematian ibu", value: "173 per 100.000", note: "Kelahiran hidup, 2020" },
  { indicator: "Prevalensi stunting balita", value: "21,5%", note: "Survei Status Gizi Indonesia 2023" },
  { indicator: "Peserta JKN (BPJS Kesehatan)", value: "280,6 juta jiwa", note: "98,2% penduduk, 2024" },
  { indicator: "Rumah sakit", value: "3.193 unit", note: "2024" },
  { indicator: "Puskesmas", value: "10.374 unit", note: "2024" },
  { indicator: "Dokter", value: "± 158 ribu", note: "2024" },
];

// Perdagangan luar negeri 2024 (miliar US$, BPS).
export const TRADE = [
  { label: "Ekspor", value: 264.7 },
  { label: "Impor", value: 233.7 },
  { label: "Surplus neraca", value: 31.0 },
];

// Daftar rujukan untuk halaman Sumber Data.
export const SOURCES = [
  { name: "BPS — Hasil Sensus Penduduk 2020", detail: "Jumlah penduduk 270,2 juta jiwa (September 2020).", year: "2020" },
  { name: "BPS — Proyeksi Penduduk 2020–2045", detail: "Estimasi penduduk 281,6 juta jiwa pada 2024.", year: "2024" },
  { name: "BPS — PDB Indonesia 2024", detail: "PDB nominal Rp22.139 triliun; tumbuh 5,03%.", year: "2024" },
  { name: "BPS — Profil Kemiskinan, Maret 2024", detail: "Tingkat kemiskinan 9,03%; garis kemiskinan Rp582.932/kapita/bulan.", year: "2024" },
  { name: "BPS — Keadaan Ketenagakerjaan, Agustus 2024", detail: "TPT 4,91%; angkatan kerja 152,1 juta orang.", year: "2024" },
  { name: "BPS — Indeks Pembangunan Manusia 2024", detail: "IPM 75,02; harapan hidup 74,2 tahun; rata-rata lama sekolah 9,35 tahun.", year: "2024" },
  { name: "BPS — Statistik Perdagangan Luar Negeri 2024", detail: "Ekspor US$264,7 miliar; impor US$233,7 miliar.", year: "2024" },
  { name: "Survei Status Gizi Indonesia (SSGI) 2023", detail: "Prevalensi stunting balita 21,5%.", year: "2023" },
];

// Indeks pencarian sederhana: kata kunci -> rute + judul + ringkasan.
export const SEARCH_INDEX = [
  { route: "#/penduduk", title: "Penduduk Indonesia", text: "281,6 juta jiwa 2024, pertumbuhan penduduk, struktur umur, piramida penduduk, sensus 2020" },
  { route: "#/penduduk", title: "Struktur umur penduduk", text: "usia produktif 68,7 persen, anak 24,6 persen, lansia 6,7 persen, bonus demografi" },
  { route: "#/ekonomi", title: "PDB Indonesia", text: "PDB 22.139 triliun rupiah 2024, pertumbuhan ekonomi 5,03 persen, PDB per kapita 4.960 dolar" },
  { route: "#/ekonomi", title: "Kemiskinan", text: "tingkat kemiskinan 9,03 persen Maret 2024, garis kemiskinan 582.932 rupiah" },
  { route: "#/ekonomi", title: "Pengangguran", text: "TPT 4,91 persen Agustus 2024, angkatan kerja 152,1 juta, Sakernas" },
  { route: "#/ekonomi", title: "Inflasi", text: "inflasi 1,57 persen Desember 2024, IHK, harga konsumen" },
  { route: "#/ekonomi", title: "Ekspor dan impor", text: "ekspor 264,7 miliar dolar 2024, impor 233,7 miliar, surplus 31 miliar" },
  { route: "#/provinsi", title: "Provinsi terpadat", text: "Jawa Barat 49,9 juta, Jawa Timur 41,8 juta, Jawa Tengah 37,9 juta, DKI Jakarta kepadatan tertinggi" },
  { route: "#/provinsi", title: "Kepadatan penduduk provinsi", text: "DKI Jakarta 16.060 jiwa per km2, Jawa Barat 1.410, Papua 13 jiwa per km2" },
  { route: "#/pendidikan", title: "Pendidikan", text: "rata-rata lama sekolah 9,35 tahun, harapan lama sekolah 13,21 tahun, melek huruf 96,9 persen" },
  { route: "#/pendidikan", title: "Kesehatan", text: "harapan hidup 74,2 tahun, stunting 21,5 persen, JKN BPJS 280,6 juta peserta, puskesmas" },
  { route: "#/pendidikan", title: "Indeks Pembangunan Manusia", text: "IPM 75,02 tahun 2024, pembangunan manusia" },
  { route: "#/tentang", title: "Sumber data BPS", text: "Badan Pusat Statistik, sensus penduduk, proyeksi, metodologi, rujukan" },
];
