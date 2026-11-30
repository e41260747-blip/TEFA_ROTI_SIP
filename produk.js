/* TEFA BAKERY - Data produk roti (mengikuti web TEFA).
   Enam produk pertama = "Produk Unggulan" di Beranda. */

// Foto diambil dari web TEFA. Agar bisa dipakai offline, unduh fotonya ke folder
// gambar/produk/ lalu ganti FOTO_BASE menjadi "gambar/produk/".
const FOTO_BASE = "https://tefa-bakery-and-coffee.vercel.app/assets/asset_tefa/";

const PRODUK = [
  { id:"pisang-coklat", nama:"Roti Pisang Coklat", sub:"Roti Manis", harga:5000, rating:4.9, foto:"Roti Manis isi Pisang Coklat.jpg", desc:"Perpaduan pisang manis dan cokelat lumer." },
  { id:"roti-boy", nama:"Roti Boy", sub:"Roti Manis", harga:5000, rating:4.8, foto:"Roti Boy.jpg", desc:"Roti manis dengan cita rasa kaya dan lembut." },
  { id:"abon-gulung", nama:"Roti Abon Gulung", sub:"Roti Manis", harga:5000, rating:4.7, foto:"Roti Abon Gulung.jpg", desc:"Roti gulung lembut dengan abon gurih." },
  { id:"isi-daging", nama:"Roti Isi Daging", sub:"Roti Manis", harga:5000, rating:4.8, foto:"Roti Isi Daging.jpg", desc:"Isian daging gurih yang mengenyangkan." },
  { id:"pizza", nama:"Roti Pizza", sub:"Roti Manis", harga:5000, rating:4.9, foto:"Roti Pizza.jpg", desc:"Roti dengan topping ala pizza yang gurih." },
  { id:"sobek", nama:"Roti Sobek", sub:"Roti Spesial", harga:14000, rating:5.0, foto:"Roti Sobek.jpg", desc:"Roti sobek super lembut untuk dinikmati bersama." },
  { id:"keju", nama:"Roti Keju", sub:"Roti Manis", harga:5000, rating:4.7, foto:"Roti Keju.jpg", desc:"Isian keju melimpah, gurih dan lembut." },
  { id:"sosis", nama:"Roti Sosis", sub:"Roti Manis", harga:5000, rating:4.9, foto:"Roti Sosis.jpg", desc:"Roti lembut dengan sosis gurih di dalamnya." },
  { id:"abon", nama:"Roti Abon", sub:"Roti Manis", harga:5000, rating:4.7, foto:"Roti Abon.jpg", desc:"Roti lembut dengan taburan abon gurih." },
  { id:"coklat-kacang", nama:"Roti Coklat Topping Kacang", sub:"Roti Manis", harga:5000, rating:4.8, foto:"Roti Coklat Topping Kacang.jpg", desc:"Cokelat manis dengan taburan kacang renyah." },
  { id:"tawar", nama:"Roti Tawar", sub:"Roti Spesial", harga:12000, rating:4.9, foto:"Roti Tawar.jpg", desc:"Roti tawar premium untuk sarapan keluarga." },
  { id:"kasur", nama:"Roti Kasur", sub:"Roti Spesial", harga:14000, rating:4.8, foto:"Roti Kasur.jpg", desc:"Empuk dan lezat, selembut kasur." }
];

/* Paket Snack Box (sesuai laporan: rincian isi roti + harga per box).
   Isi dan harga di bawah ini contoh: harga = jumlah harga roti di dalamnya.
   Ubah daftar "isi" (id roti di atas) untuk menyesuaikan paket. */
const PAKET = [
  { id:"paket-hemat", nama:"Snack Box Hemat", isi:["roti-boy","pisang-coklat","abon-gulung"], desc:"Tiga roti manis favorit untuk rapat dan kegiatan organisasi." },
  { id:"paket-gurih", nama:"Snack Box Gurih", isi:["isi-daging","pizza","roti-boy"], desc:"Perpaduan roti gurih dan manis yang mengenyangkan." },
  { id:"paket-spesial", nama:"Snack Box Spesial", isi:["sobek","pisang-coklat","isi-daging"], desc:"Roti sobek lembut ditambah dua roti pilihan." }
];
PAKET.forEach((k) => {
  k.items = k.isi.map((id) => PRODUK.find((p) => p.id === id));
  k.harga = k.items.reduce((t, p) => t + p.harga, 0);
});
