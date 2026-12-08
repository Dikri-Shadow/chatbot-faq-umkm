// Logika murni chatbot FAQ UMKM.
// Tanpa DOM, tanpa jaringan, jadi bisa dites langsung dengan node --test.
(function (global) {
  "use strict";

  function formatRupiah(angka) {
    var n = Math.round(Number(angka) || 0);
    var tanda = n < 0 ? "-" : "";
    var digit = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return tanda + "Rp" + digit;
  }

  var INTENT_KEYWORDS = [
    { intent: "katalog", kata: ["katalog", "menu", "produk", "jual apa", "ada apa", "daftar"] },
    // jam-buka sebelum harga, supaya "buka jam berapa" tidak tertangkap kata "berapa"
    { intent: "jam-buka", kata: ["jam buka", "buka jam", "tutup jam", "jam operasional", "buka sampai", "masih buka"] },
    // pembayaran dan pengiriman sebelum harga, supaya "ongkir berapa"
    // dan "bayar berapa caranya" tidak tertangkap kata "berapa"
    { intent: "pembayaran", kata: ["pembayaran", "bayar", "qris", "transfer", "tunai", "cod", "e wallet", "ewallet", "dana", "ovo", "gopay"] },
    { intent: "pengiriman", kata: ["pengiriman", "ongkir", "ongkos kirim", "kirim", "antar", "delivery", "diantar", "ambil sendiri", "pickup"] },
    { intent: "harga", kata: ["harga", "berapa", "price", "tarif"] },
    { intent: "lokasi", kata: ["lokasi", "alamat", "dimana", "di mana", "maps", "tempatnya"] },
    { intent: "cara-pesan", kata: ["cara pesan", "cara order", "pesan gimana", "order gimana", "beli gimana", "checkout"] },
    { intent: "keranjang", kata: ["keranjang", "cart", "pesanan saya", "order saya"] },
    { intent: "sapa", kata: ["halo", "hai", "hello", "pagi", "siang", "sore", "malam", "assalamualaikum"] },
    { intent: "terima-kasih", kata: ["terima kasih", "makasih", "thanks", "thank you"] },
  ];

  function normalisasi(teks) {
    return String(teks || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Kembalikan nama intent yang paling cocok, atau "tidak-paham".
  function cocokkanIntent(teks) {
    var t = " " + normalisasi(teks) + " ";
    if (t.trim() === "") return "tidak-paham";
    for (var i = 0; i < INTENT_KEYWORDS.length; i++) {
      var grup = INTENT_KEYWORDS[i];
      for (var j = 0; j < grup.kata.length; j++) {
        if (t.indexOf(" " + grup.kata[j] + " ") !== -1 || t.indexOf(" " + grup.kata[j]) !== -1) {
          return grup.intent;
        }
      }
    }
    return "tidak-paham";
  }

  function cariProduk(katalog, id) {
    for (var i = 0; i < katalog.length; i++) {
      if (katalog[i].id === id) return katalog[i];
    }
    return null;
  }

  // Keranjang: array {id, jumlah}. Fungsi-fungsi ini tidak mengubah input.
  function tambahKeKeranjang(keranjang, id, jumlah) {
    var tambah = jumlah == null ? 1 : jumlah;
    var hasil = [];
    var ditemukan = false;
    for (var i = 0; i < keranjang.length; i++) {
      var item = keranjang[i];
      if (item.id === id) {
        ditemukan = true;
        var baru = item.jumlah + tambah;
        if (baru > 0) hasil.push({ id: id, jumlah: baru });
      } else {
        hasil.push({ id: item.id, jumlah: item.jumlah });
      }
    }
    if (!ditemukan && tambah > 0) hasil.push({ id: id, jumlah: tambah });
    return hasil;
  }

  function totalKeranjang(keranjang, katalog) {
    var total = 0;
    var jumlahItem = 0;
    for (var i = 0; i < keranjang.length; i++) {
      var produk = cariProduk(katalog, keranjang[i].id);
      if (produk) {
        total += produk.harga * keranjang[i].jumlah;
        jumlahItem += keranjang[i].jumlah;
      }
    }
    return { total: total, jumlahItem: jumlahItem };
  }

  // Ringkasan order siap kirim ke admin lewat WhatsApp.
  function ringkasanOrder(keranjang, katalog, namaToko, namaPembeli) {
    var baris = ["Halo " + namaToko + ", saya mau pesan:"];
    var total = 0;
    for (var i = 0; i < keranjang.length; i++) {
      var produk = cariProduk(katalog, keranjang[i].id);
      if (!produk) continue;
      var subtotal = produk.harga * keranjang[i].jumlah;
      total += subtotal;
      baris.push(
        "- " + produk.nama + " x" + keranjang[i].jumlah +
        " = " + formatRupiah(subtotal)
      );
    }
    baris.push("Total: " + formatRupiah(total));
    if (namaPembeli) baris.push("Nama: " + namaPembeli);
    return baris.join("\n");
  }

  function tautanWhatsApp(nomor, pesan) {
    var bersih = String(nomor || "").replace(/[^0-9]/g, "");
    return "https://wa.me/" + bersih + "?text=" + encodeURIComponent(pesan);
  }

  function teksKatalog(katalog) {
    var baris = ["Ini katalog kami:"];
    for (var i = 0; i < katalog.length; i++) {
      var p = katalog[i];
      baris.push("- " + p.nama + ": " + formatRupiah(p.harga) + " per " + p.satuan);
    }
    baris.push("Ketik nama produk atau pakai tombol di katalog untuk menambah ke keranjang.");
    return baris.join("\n");
  }

  var api = {
    formatRupiah: formatRupiah,
    normalisasi: normalisasi,
    cocokkanIntent: cocokkanIntent,
    cariProduk: cariProduk,
    tambahKeKeranjang: tambahKeKeranjang,
    totalKeranjang: totalKeranjang,
    ringkasanOrder: ringkasanOrder,
    tautanWhatsApp: tautanWhatsApp,
    teksKatalog: teksKatalog,
  };

  global.ChatbotLogic = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
