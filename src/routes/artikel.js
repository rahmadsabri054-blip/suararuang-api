import { Router } from "express";
import { artikel } from "../data/store.js";

const router = Router();
router.get("/", (req, res) => res.status(200).json({ success: true, data: artikel, meta: { jumlah: artikel.length } }));
export default router;
