// ============================================================
// KONFIGURASI TOKO
// Ganti semua isi file ini dengan data toko kamu sendiri.
// Nomor WhatsApp di bawah adalah CONTOH, wajib diganti.
// ============================================================
(function (global) {
  "use strict";

  var config = {
    namaToko: "Kedai Kopi Senja (Contoh)",
    sapaan:
      "Halo, selamat datang di Kedai Kopi Senja. Ini toko contoh untuk demo. Silakan tanya katalog, harga, jam buka, lokasi, atau cara pesan.",
    jamBuka: "Senin sampai Sabtu, pukul 08.00-21.00 WIB. Minggu tutup.",
    lokasi: "Jl. Contoh Raya No. 1, Sukabumi (alamat contoh)",
    pembayaran: "Tunai, QRIS, dan transfer bank. Detailnya dikonfirmasi admin lewat WhatsApp setelah order masuk. (contoh)",
    pengiriman: "Ambil sendiri di toko, atau diantar untuk area sekitar toko. Ongkir dihitung admin sesuai jarak. (contoh)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sukabumi",
    // GANTI dengan nomor WhatsApp toko kamu, format 62xxxxxxxxxxx tanpa tanda +
    whatsapp: "6281200000000",
    katalog: [
      { id: "kopi-susu", nama: "Kopi Susu Senja", harga: 15000, satuan: "gelas" },
      { id: "americano", nama: "Americano", harga: 12000, satuan: "gelas" },
      { id: "matcha", nama: "Matcha Latte", harga: 18000, satuan: "gelas" },
      { id: "roti-bakar", nama: "Roti Bakar Cokelat", harga: 10000, satuan: "porsi" },
      { id: "kentang", nama: "Kentang Goreng", harga: 12000, satuan: "porsi" },
    ],
  };

  global.CHATBOT_CONFIG = config;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = config;
  }
})(typeof window !== "undefined" ? window : globalThis);
