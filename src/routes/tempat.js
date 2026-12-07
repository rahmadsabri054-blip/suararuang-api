import { Router } from "express";
import { tempat, laporan, statistik } from "../data/store.js";

const router = Router();
const bersih = (v) => String(v || "").trim().toLowerCase();

router.get("/", (req, res) => {
  const q = bersih(req.query.q), kategori = bersih(req.query.kategori);
  const aktivitas = bersih(req.query.aktivitas), kebisingan = bersih(req.query.kebisingan);

  const hasil = tempat
    .map((t) => ({ ...t, statistik: statistik(t.id) }))
    .filter((t) => `${t.nama} ${t.alamat}`.toLowerCase().includes(q)
      && (!kategori || t.kategori === kategori)
      && (!aktivitas || t.aktivitas.includes(aktivitas))
      && (!kebisingan || t.statistik.dominan === kebisingan));

  res.status(200).json({ success: true, data: hasil, meta: { jumlah: hasil.length, q, kategori, aktivitas, kebisingan } });
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = tempat.find((t) => t.id === id);
  if (!Number.isInteger(id) || !item) {
    return res.status(404).json({ success: false, error: { code: "PLACE_NOT_FOUND", message: "Tempat tidak ditemukan." } });
  }
  item.kunjunganProfil++;
  const riwayat = laporan.filter((l) => l.tempatId === id).slice().reverse();
  return res.status(200).json({ success: true, data: { ...item, statistik: statistik(id), laporan: riwayat } });
});

export default router;
