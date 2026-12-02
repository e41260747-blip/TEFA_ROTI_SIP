/* TEFA BAKERY - Data produk roti (mengikuti web TEFA).
   Enam produk pertama = "Produk Unggulan" di Beranda. */

// Foto diambil dari web TEFA. Agar bisa dipakai offline, unduh fotonya ke folder
// gambar/produk/ lalu ganti FOTO_BASE menjadi "gambar/produk/".
const FOTO_BASE = "gambar/produk/";  // folder foto produk (offline)

const PRODUK = [
  { id:"pisang-coklat", nama:"Roti Pisang Coklat", sub:"Roti Manis", harga:5000, rating:4.9, foto:"pisang-coklat.jpg", desc:"Perpaduan pisang manis dan cokelat lumer." },
  { id:"roti-boy", nama:"Roti Boy", sub:"Roti Manis", harga:5000, rating:4.8, foto:"roti-boy.jpg", desc:"Roti manis dengan cita rasa kaya dan lembut." },
  { id:"abon-gulung", nama:"Roti Abon Gulung", sub:"Roti Spesial", harga:5000, rating:4.7, foto:"abon-gulung.jpg", desc:"Roti gulung lembut dengan abon gurih." },
  { id:"isi-daging", nama:"Roti Isi Daging", sub:"Roti Spesial", harga:5000, rating:4.8, foto:"isi-daging.jpg", desc:"Isian daging gurih yang mengenyangkan." },
  { id:"pizza", nama:"Roti Pizza", sub:"Roti Spesial", harga:5000, rating:4.9, foto:"pizza.jpg", desc:"Roti dengan topping ala pizza yang gurih." },
  { id:"sobek", nama:"Roti Sobek", sub:"Roti Spesial", harga:14000, rating:5.0, foto:"sobek.jpg", desc:"Roti sobek super lembut untuk dinikmati bersama." },
  { id:"keju", nama:"Roti Keju", sub:"Roti Manis", harga:5000, rating:4.7, foto:"keju.jpg", desc:"Isian keju melimpah, gurih dan lembut." },
  { id:"sosis", nama:"Roti Sosis", sub:"Roti Spesial", harga:5000, rating:4.9, foto:"sosis.jpg", desc:"Roti lembut dengan sosis gurih di dalamnya." },
  { id:"cream keju", nama:"Roti Cream Keju", sub:"Roti Manis", harga:5000, rating:4.7, foto:"cream-coklat-keju.jpg", desc:"Roti lembut dengan taburan cream keju gurih." },
  { id:"coklat-kacang", nama:"Roti Coklat Topping Kacang", sub:"Roti Manis", harga:5000, rating:4.8, foto:"coklat-kacang.jpg", desc:"Cokelat manis dengan taburan kacang renyah." },
  { id:"tawar", nama:"Roti Tawar", sub:"Roti Spesial", harga:12000, rating:4.9, foto:"tawar.jpg", desc:"Roti tawar premium untuk sarapan keluarga." },
  { id:"donat coklat", nama:"Roti Donat Coklat", sub:"Roti Manis", harga:5000, rating:4.9, foto:"donat-coklat.jpg", desc:"Donat lembut dengan rasa coklat yang menggugah selera." }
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
