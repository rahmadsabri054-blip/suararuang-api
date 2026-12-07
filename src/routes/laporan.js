import { Router } from "express";
import { tempat, laporan, KEBISINGAN } from "../data/store.js";

const router = Router();
const AKTIVITAS = ["belajar", "bekerja", "membaca", "diskusi", "bersantai"];

router.get("/", (req, res) => {
  res.status(200).json({ success: true, data: laporan, meta: { jumlah: laporan.length } });
});

router.post("/", (req, res) => {
  const { tempatId, kebisingan, aktivitas, waktu, keterangan = "", namaPelapor } = req.body;

  if (!Number.isInteger(tempatId) || !tempat.some((t) => t.id === tempatId)) {
    return kirimValidasi(res, "tempatId tidak valid.", 404, "PLACE_NOT_FOUND");
  }
  if (!KEBISINGAN.includes(kebisingan)) return kirimValidasi(res, "kebisingan harus tenang, sedang, atau bising.");
  if (!AKTIVITAS.includes(aktivitas)) return kirimValidasi(res, `aktivitas harus salah satu dari: ${AKTIVITAS.join(", ")}.`);
  if (typeof waktu !== "string" || !/^\d{2}:\d{2}$/.test(waktu)) return kirimValidasi(res, "waktu harus berformat HH:MM.");
  if (typeof namaPelapor !== "string" || namaPelapor.trim().length < 3) return kirimValidasi(res, "namaPelapor minimal 3 karakter.");
  if (typeof keterangan !== "string" || keterangan.length > 200) return kirimValidasi(res, "keterangan maksimal 200 karakter.");

  const baru = {
    id: laporan.length ? laporan[laporan.length - 1].id + 1 : 1,
    tempatId, kebisingan, aktivitas, waktu,
    keterangan: keterangan.trim(), namaPelapor: namaPelapor.trim(), dibuatPada: new Date().toISOString()
  };
  laporan.push(baru);
  return res.status(201).location(`/api/laporan/${baru.id}`).json({ success: true, data: baru });
});

function kirimValidasi(res, message, status = 400, code = "VALIDATION_ERROR") {
  return res.status(status).json({ success: false, error: { code, message } });
}

export default router;
