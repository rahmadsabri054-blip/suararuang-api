export const KEBISINGAN = ["tenang", "sedang", "bising"];

export const tempat = [
  { id: 1, nama: "Kopi Sudut", kategori: "kafe", alamat: "Jl. Contoh No. 1, Padang", jam: "08.00-22.00",
    fasilitas: ["Wi-Fi", "Stop kontak", "Indoor"], aktivitas: ["belajar", "bekerja"], promo: "Diskon 10% mahasiswa", kunjunganProfil: 1250 },
  { id: 2, nama: "Ruang Fokus Coworking", kategori: "coworking", alamat: "Jl. Contoh No. 2, Padang", jam: "09.00-21.00",
    fasilitas: ["Wi-Fi", "Stop kontak", "AC", "Ruang diskusi"], aktivitas: ["bekerja", "diskusi"], promo: "", kunjunganProfil: 870 },
  { id: 3, nama: "Taman Baca Senja", kategori: "perpustakaan", alamat: "Jl. Contoh No. 3, Padang", jam: "10.00-20.00",
    fasilitas: ["Wi-Fi", "Outdoor"], aktivitas: ["membaca", "belajar"], promo: "", kunjunganProfil: 430 },
  { id: 4, nama: "Warung Kopi Riuh", kategori: "kafe", alamat: "Jl. Contoh No. 4, Padang", jam: "11.00-24.00",
    fasilitas: ["Wi-Fi", "Outdoor"], aktivitas: ["bersantai", "diskusi"], promo: "Paket kelompok", kunjunganProfil: 640 }
];

// Data awal: [tempatId, kebisingan, aktivitas]
const awal = [[1,"tenang","belajar"],[1,"tenang","bekerja"],[1,"sedang","belajar"],[2,"tenang","bekerja"],[2,"tenang","diskusi"],
  [3,"tenang","membaca"],[3,"tenang","belajar"],[4,"bising","bersantai"],[4,"bising","diskusi"],[4,"sedang","bersantai"]];

export const laporan = awal.map(([tempatId, kebisingan, aktivitas], i) => ({
  id: i + 1, tempatId, kebisingan, aktivitas, waktu: "10:00", keterangan: "Laporan awal",
  namaPelapor: "Pengguna", dibuatPada: new Date().toISOString()
}));

export const artikel = [
  { id: 1, judul: "Mengapa kebisingan dapat mengganggu konsentrasi?", ringkasan: "Suara percakapan membuat otak terus memproses informasi yang tidak relevan." },
  { id: 2, judul: "Tips memilih tempat belajar yang nyaman", ringkasan: "Cek kebisingan, stop kontak, Wi-Fi, dan jam ramai sebelum berangkat." },
  { id: 3, judul: "Dampak paparan suara keras terhadap pendengaran", ringkasan: "Paparan suara keras dalam waktu lama dapat merusak pendengaran." }
];

export function statistik(tempatId) {
  const daftar = laporan.filter((l) => l.tempatId === tempatId);
  const hitung = { tenang: 0, sedang: 0, bising: 0 };
  for (const l of daftar) hitung[l.kebisingan]++;
  const total = daftar.length;
  const persen = Object.fromEntries(KEBISINGAN.map((k) => [k, total ? Math.round((hitung[k] / total) * 100) : 0]));
  const dominan = total ? KEBISINGAN.reduce((a, b) => (hitung[b] > hitung[a] ? b : a)) : null;
  return { total, persen, dominan };
}
