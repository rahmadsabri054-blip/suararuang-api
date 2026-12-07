"use strict";

document.addEventListener("DOMContentLoaded", () => {
  muatTempat();
  muatArtikel();
  document.querySelector("#form-cari").addEventListener("submit", (e) => { e.preventDefault(); muatTempat(); });
});

function el(tag, teks = "", kelas = "") {
  const node = document.createElement(tag);
  node.textContent = teks;
  if (kelas) node.className = kelas;
  return node;
}

async function ambil(url, opsi) {
  const respons = await fetch(url, opsi);
  const body = await respons.json();
  if (!respons.ok) throw new Error(body.error?.message || "Permintaan gagal.");
  return body;
}

async function muatTempat() {
  const status = document.querySelector("#status");
  const params = new URLSearchParams({
    q: document.querySelector("#q").value,
    aktivitas: document.querySelector("#aktivitas").value,
    kebisingan: document.querySelector("#kebisingan").value
  });
  try {
    status.classList.remove("error");
    const body = await ambil(`/api/tempat?${params}`);
    document.querySelector("#katalog").replaceChildren(...body.data.map(buatKartu));
    status.textContent = `${body.meta.jumlah} tempat ditemukan.`;
  } catch (error) {
    status.textContent = error.message;
    status.classList.add("error");
  }
}

function buatTag(dominan) {
  return el("span", dominan || "belum ada laporan", `tag ${dominan || ""}`);
}

function buatKartu(t) {
  const a = el("article", "", "klik");
  a.append(el("h3", t.nama), el("p", `${t.kategori} · ${t.alamat}`), buatTag(t.statistik.dominan), el("p", t.fasilitas.join(", ")));
  if (t.promo) a.append(el("p", `Promo: ${t.promo}`));
  a.addEventListener("click", () => tampilDetail(t.id));
  return a;
}

function buatBar(persen) {
  const bar = el("div", "", "bar");
  for (const k of ["tenang", "sedang", "bising"]) {
    const bagian = el("div", "", k);
    bagian.style.width = `${persen[k]}%`;
    bar.append(bagian);
  }
  return bar;
}

async function tampilDetail(id) {
  const box = document.querySelector("#detail");
  try {
    const { data: t } = await ambil(`/api/tempat/${id}`);
    const form = buatForm(t.id);
    const riwayat = t.laporan.length
      ? t.laporan.map((l) => el("p", `${l.kebisingan} · ${l.aktivitas} · ${l.waktu} — ${l.keterangan} (${l.namaPelapor})`))
      : [el("p", "Belum ada laporan. Jadilah yang pertama.")];
    box.replaceChildren(
      el("h2", t.nama), el("p", `${t.alamat} · buka ${t.jam} · ${t.kunjunganProfil} kunjungan profil`),
      el("h3", `Tingkat kebisingan (${t.statistik.total} laporan)`), buatBar(t.statistik.persen),
      el("p", `Tenang ${t.statistik.persen.tenang}% · Sedang ${t.statistik.persen.sedang}% · Bising ${t.statistik.persen.bising}%`),
      el("h3", "Tambah laporan"), form, el("h3", "Riwayat laporan"), ...riwayat
    );
    box.hidden = false;
    box.scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    alert(error.message);
  }
}

function buatForm(tempatId) {
  const form = el("form", "", "lapor");
  form.innerHTML = `
    <select name="kebisingan"><option>tenang</option><option>sedang</option><option>bising</option></select>
    <select name="aktivitas"><option>belajar</option><option>bekerja</option><option>membaca</option><option>diskusi</option><option>bersantai</option></select>
    <input type="time" name="waktu" required>
    <input name="namaPelapor" placeholder="Nama kamu" required minlength="3">
    <textarea name="keterangan" placeholder="Keterangan (opsional)" maxlength="200"></textarea>
    <button>Kirim laporan</button><p class="pesan" role="status"></p>`;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pesan = form.querySelector(".pesan");
    try {
      await ambil("/api/laporan", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tempatId, ...Object.fromEntries(new FormData(form)) })
      });
      await tampilDetail(tempatId);
      muatTempat();
    } catch (error) {
      pesan.textContent = error.message;
      pesan.className = "pesan error";
    }
  });
  return form;
}

async function muatArtikel() {
  try {
    const body = await ambil("/api/artikel");
    document.querySelector("#artikel").replaceChildren(...body.data.map((a) => {
      const n = el("article"); n.append(el("h3", a.judul), el("p", a.ringkasan)); return n;
    }));
  } catch { /* abaikan */ }
}
