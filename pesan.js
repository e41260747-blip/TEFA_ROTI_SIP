/* TEFA BAKERY - Katalog, keranjang bersama, dan chat WhatsApp */

// GANTI nomor WhatsApp admin TEFA (format: kode negara tanpa +, tanpa 0 di depan)
const NOMOR_WA = "6283152771244";  // contoh: 6281234567890 = +62 812-3456-7890

const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
const bukaWA = (teks) =>
  window.open("https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank");
const cari = (id) => PRODUK.find((p) => p.id === id) || PAKET.find((k) => k.id === id);

/* ---------- Penyimpanan (localStorage dengan cadangan memori) ---------- */
const KUNCI_KERANJANG = "tefa_keranjang";
const KUNCI_NAMA = "tefa_nama";
let memori = {};
function baca(k, awal) {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : awal; }
  catch (e) { return k in memori ? memori[k] : awal; }
}
function simpan(k, v) {
  memori[k] = v;
  try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
}

let keranjang = baca(KUNCI_KERANJANG, {}); // { id: jumlah }
Object.keys(keranjang).forEach((id) => { if (!cari(id)) delete keranjang[id]; });

const jumlahItem = () => Object.values(keranjang).reduce((a, b) => a + b, 0);
const totalHarga = () =>
  Object.entries(keranjang).reduce((t, [id, n]) => t + cari(id).harga * n, 0);

/* ---------- Toast ---------- */
let toastEl, toastTimer;
function toast(teks) {
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast-tefa";
    toastEl.setAttribute("role", "status");
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = teks;
  toastEl.classList.add("tampil");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("tampil"), 1800);
}

/* ---------- Operasi keranjang ---------- */
function ubahJumlah(id, delta, tampilToast) {
  const baru = (keranjang[id] || 0) + delta;
  if (baru <= 0) delete keranjang[id]; else keranjang[id] = baru;
  simpan(KUNCI_KERANJANG, keranjang);
  if (tampilToast && delta > 0) toast("✓ " + cari(id).nama + " ditambahkan");
  segarkan();
}

/* ---------- Tampilan kartu produk ---------- */
const urlFoto = (p) => FOTO_BASE + encodeURIComponent(p.foto);

function kartuHTML(p, mode) {
  const n = keranjang[p.id] || 0;
  let aksi;
  if (mode === "order" && n > 0) {
    aksi =
      '<div class="stepper" role="group" aria-label="Jumlah ' + p.nama + '">' +
      '<button type="button" data-aksi="kurang" data-id="' + p.id + '" aria-label="Kurangi">−</button>' +
      "<b>" + n + "</b>" +
      '<button type="button" data-aksi="tambah" data-id="' + p.id + '" aria-label="Tambah">+</button></div>';
  } else {
    aksi =
      '<button type="button" class="btn btn-karamel w-100" data-aksi="tambah" data-id="' + p.id + '">' +
      (mode === "order" ? "+ Tambah" : "Keranjang") + "</button>";
  }
  return (
    '<div class="col-6 col-md-4">' +
    '<article class="produk-kartu h-100">' +
    '<div class="produk-gambar"><img src="' + urlFoto(p) + '" alt="' + p.nama + '" loading="lazy" ' +
    "onerror=\"this.parentNode.classList.add('tanpa-foto');this.remove()\">" +
    '<em class="label-kat">' + p.sub + "</em></div>" +
    '<div class="produk-isi">' +
    '<div class="rating" aria-label="Rating ' + p.rating + '">★ ' + p.rating.toFixed(1) + "</div>" +
    '<h3 class="produk-nama">' + p.nama + "</h3>" +
    '<p class="produk-desc">' + p.desc + "</p>" +
    '<div class="produk-harga">' + rupiah(p.harga) + "</div>" +
    '<div class="produk-aksi">' + aksi + "</div>" +
    "</div></article></div>"
  );
}

/* ---------- Grid ---------- */
const grid = document.getElementById("grid-produk");
const mode = grid ? grid.dataset.mode : null;
let subAktif = "semua";

// Filter jenis roti (chip) di halaman Produk
const elFilter = document.getElementById("filter-sub");
if (elFilter) {
  const jenis = ["semua", ...new Set(PRODUK.map((p) => p.sub))];
  elFilter.innerHTML = jenis
    .map((j) => '<button type="button" class="chip' + (j === "semua" ? " aktif" : "") + '" data-sub="' + j + '">' + (j === "semua" ? "Semua Roti" : j) + "</button>")
    .join("");
  elFilter.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sub]");
    if (!b) return;
    subAktif = b.dataset.sub;
    elFilter.querySelectorAll(".chip").forEach((c) => c.classList.toggle("aktif", c === b));
    renderGrid();
  });
}

function renderGrid() {
  if (!grid) return;
  let daftar = PRODUK;
  if (mode === "favorit") daftar = PRODUK.slice(0, 6);
  else if (subAktif !== "semua") daftar = PRODUK.filter((p) => p.sub === subAktif);
  grid.innerHTML = daftar.map((p) => kartuHTML(p, mode)).join("");
}
if (grid) {
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-aksi]");
    if (!b) return;
    ubahJumlah(b.dataset.id, b.dataset.aksi === "tambah" ? 1 : -1, true);
  });
}

/* ---------- Paket Snack Box ---------- */
const gridPaket = document.getElementById("grid-paket");
if (gridPaket) {
  gridPaket.innerHTML = PAKET.map((k) => {
    const foto = k.items
      .map((p) => '<img src="' + urlFoto(p) + '" alt="' + p.nama + '" loading="lazy" onerror="this.remove()">')
      .join("");
    const isi = k.items.map((p) => "<li>" + p.nama + "</li>").join("");
    return (
      '<div class="col-md-6 col-lg-4"><article class="produk-kartu paket-kartu h-100">' +
      '<div class="paket-foto">' + foto + "</div>" +
      '<div class="produk-isi">' +
      '<span class="label-paket">Paket Snack Box</span>' +
      '<h3 class="produk-nama">' + k.nama + "</h3>" +
      '<p class="produk-desc">' + k.desc + "</p>" +
      '<ul class="paket-isi">' + isi + "</ul>" +
      '<div class="produk-harga">' + rupiah(k.harga) + ' <small>/ box</small></div>' +
      '<div class="produk-aksi"><button type="button" class="btn btn-karamel w-100" data-paket="' + k.id + '">Pesan Paket</button></div>' +
      "</div></article></div>"
    );
  }).join("");
  gridPaket.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-paket]");
    if (!b) return;
    keranjang[b.dataset.paket] = (keranjang[b.dataset.paket] || 0) + 1;
    simpan(KUNCI_KERANJANG, keranjang);
    window.location.href = "layanan.html";
  });
}

/* ---------- Panel pesanan (halaman pemesanan) ---------- */
const elDaftar = document.getElementById("daftar-keranjang");
const elKosong = document.getElementById("keranjang-kosong");
const elArea = document.getElementById("area-beli");
const elTotal = document.getElementById("total");

function renderPanel() {
  if (!elDaftar) return;
  const ids = Object.keys(keranjang);
  elDaftar.innerHTML = ids
    .map((id) => {
      const p = cari(id), n = keranjang[id];
      return (
        '<li><span class="nama">' + p.nama + "<small>" + rupiah(p.harga) + " × " + n + "</small></span>" +
        '<span class="stepper stepper-kecil">' +
        '<button type="button" data-aksi="kurang" data-id="' + id + '" aria-label="Kurangi ' + p.nama + '">−</button>' +
        "<b>" + n + "</b>" +
        '<button type="button" data-aksi="tambah" data-id="' + id + '" aria-label="Tambah ' + p.nama + '">+</button></span>' +
        '<span class="sub">' + rupiah(p.harga * n) + "</span></li>"
      );
    })
    .join("");
  elKosong.hidden = ids.length > 0;
  elArea.hidden = ids.length === 0;
  elTotal.textContent = rupiah(totalHarga());
}
if (elDaftar) {
  elDaftar.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-aksi]");
    if (b) ubahJumlah(b.dataset.id, b.dataset.aksi === "tambah" ? 1 : -1, false);
  });
}

const elNama = document.getElementById("nama-pemesan");
if (elNama) {
  elNama.value = baca(KUNCI_NAMA, "");
  elNama.addEventListener("input", () => simpan(KUNCI_NAMA, elNama.value));
}
const btnBeli = document.getElementById("btn-beli");
if (btnBeli) {
  btnBeli.addEventListener("click", () => {
    const nama = elNama.value.trim();
    const catatan = (document.getElementById("catatan-pesanan") || {}).value || "";
    if (!nama) {
      elNama.classList.add("is-invalid");
      elNama.focus();
      toast("Isi nama pemesan terlebih dahulu");
      return;
    }
    elNama.classList.remove("is-invalid");
    let teks = "Halo TEFA Bakery, saya ingin memesan:\n";
    Object.entries(keranjang).forEach(([id, n]) => {
      const p = cari(id);
      teks += "- " + p.nama + " x" + n + " = " + rupiah(p.harga * n) + "\n";
    });
    teks += "\nTotal: " + rupiah(totalHarga()) + "\nAtas nama: " + nama;
    if (catatan.trim()) teks += "\nCatatan: " + catatan.trim();
    bukaWA(teks);
  });
}
const btnKosongkan = document.getElementById("btn-kosongkan");
if (btnKosongkan) {
  btnKosongkan.addEventListener("click", () => {
    keranjang = {};
    simpan(KUNCI_KERANJANG, keranjang);
    segarkan();
  });
}

/* ---------- Lencana jumlah & bar mobile ---------- */
function segarkan() {
  document.querySelectorAll(".js-cart-count").forEach((el) => {
    el.textContent = jumlahItem();
    el.hidden = jumlahItem() === 0;
  });
  const bar = document.getElementById("bar-pesanan");
  if (bar) {
    bar.hidden = jumlahItem() === 0;
    document.getElementById("bar-ringkas").textContent = jumlahItem() + " item · " + rupiah(totalHarga());
  }
  renderGrid();
  renderPanel();
  const profilJumlah = document.getElementById("profil-jumlah");
  if (profilJumlah) profilJumlah.textContent = jumlahItem();
  const profilTotal = document.getElementById("profil-total");
  if (profilTotal) profilTotal.textContent = rupiah(totalHarga());
}

/* ---------- Profil: simpan nama ---------- */
const formProfil = document.getElementById("form-profil");
if (formProfil) {
  const inp = document.getElementById("profil-nama");
  const tampil = () => {
    const n = baca(KUNCI_NAMA, "").trim();
    document.querySelectorAll(".js-nama").forEach((el) => (el.textContent = n || "Pengguna Contoh"));
    document.querySelectorAll(".js-inisial").forEach((el) => (el.textContent = (n || "P").charAt(0).toUpperCase()));
  };
  inp.value = baca(KUNCI_NAMA, "");
  tampil();
  formProfil.addEventListener("submit", (e) => {
    e.preventDefault();
    simpan(KUNCI_NAMA, inp.value.trim());
    tampil();
    toast("✓ Nama berhasil disimpan");
  });
}

/* ---------- Chatbox WhatsApp ---------- */
const panel = document.getElementById("wa-panel");
if (panel) {
  document.getElementById("wa-buka").addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) document.getElementById("wa-pesan").focus();
  });
  document.getElementById("wa-tutup").addEventListener("click", () => (panel.hidden = true));
  document.getElementById("wa-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("wa-pesan");
    const pesan = input.value.trim();
    if (!pesan) return;
    bukaWA(pesan);
    input.value = "";
  });
}

segarkan();
