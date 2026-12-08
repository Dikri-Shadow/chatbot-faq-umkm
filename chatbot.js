// Widget chatbot FAQ UMKM. Butuh config.js dan logic.js dimuat lebih dulu.
// Pasang di halaman mana pun:
//   <link rel="stylesheet" href="chatbot.css">
//   <script src="config.js"></script>
//   <script src="logic.js"></script>
//   <script src="chatbot.js"></script>
(function () {
  "use strict";

  var config = window.CHATBOT_CONFIG;
  var logic = window.ChatbotLogic;
  if (!config || !logic) {
    console.error("Chatbot FAQ: config.js dan logic.js harus dimuat sebelum chatbot.js");
    return;
  }

  var keranjang = [];

  var QUICK_REPLIES = [
    { label: "Lihat katalog", intent: "katalog" },
    { label: "Harga", intent: "harga" },
    { label: "Jam buka", intent: "jam-buka" },
    { label: "Lokasi", intent: "lokasi" },
    { label: "Cara pesan", intent: "cara-pesan" },
    { label: "Pembayaran", intent: "pembayaran" },
    { label: "Pengiriman", intent: "pengiriman" },
    { label: "Keranjang saya", intent: "keranjang" },
  ];

  function el(tag, className, teks) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (teks != null) node.textContent = teks;
    return node;
  }

  // ---------- Bangun tampilan ----------
  var launcher = el("button", "cb-launcher", "Tanya toko");
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Buka chat " + config.namaToko);

  var panel = el("section", "cb-panel");
  panel.hidden = true;
  panel.setAttribute("aria-label", "Chat " + config.namaToko);

  var header = el("div", "cb-header");
  var judul = el("div", "cb-judul");
  judul.appendChild(el("strong", null, config.namaToko));
  judul.appendChild(el("small", null, "Balasan otomatis, bukan AI"));
  var tombolTutup = el("button", "cb-tutup", "Tutup");
  tombolTutup.type = "button";
  header.appendChild(judul);
  header.appendChild(tombolTutup);

  var pesanBox = el("div", "cb-pesan");
  pesanBox.setAttribute("aria-live", "polite");

  var quickBox = el("div", "cb-quick");

  var form = el("form", "cb-form");
  var input = el("input", "cb-input");
  input.type = "text";
  input.placeholder = "Tulis pertanyaan...";
  input.setAttribute("aria-label", "Tulis pertanyaan");
  var tombolKirim = el("button", "cb-kirim", "Kirim");
  tombolKirim.type = "submit";
  form.appendChild(input);
  form.appendChild(tombolKirim);

  panel.appendChild(header);
  panel.appendChild(pesanBox);
  panel.appendChild(quickBox);
  panel.appendChild(form);
  document.body.appendChild(panel);
  document.body.appendChild(launcher);

  // ---------- Pesan ----------
  function tambahPesan(teks, dari) {
    var bubble = el("div", "cb-bubble " + dari);
    String(teks).split("\n").forEach(function (baris, i) {
      if (i > 0) bubble.appendChild(document.createElement("br"));
      bubble.appendChild(document.createTextNode(baris));
    });
    pesanBox.appendChild(bubble);
    pesanBox.scrollTop = pesanBox.scrollHeight;
    return bubble;
  }

  function tambahTombolProduk() {
    var wrap = el("div", "cb-produk-list");
    config.katalog.forEach(function (produk) {
      var baris = el("div", "cb-produk");
      var info = el("span", null,
        produk.nama + " - " + logic.formatRupiah(produk.harga) + "/" + produk.satuan);
      var tombol = el("button", "cb-tambah", "+ Keranjang");
      tombol.type = "button";
      tombol.addEventListener("click", function () {
        keranjang = logic.tambahKeKeranjang(keranjang, produk.id, 1);
        var ringkas = logic.totalKeranjang(keranjang, config.katalog);
        tambahPesan(
          produk.nama + " masuk keranjang. Sekarang " + ringkas.jumlahItem +
          " item, total " + logic.formatRupiah(ringkas.total) +
          ". Ketik \"keranjang\" untuk melihat, atau lanjut belanja.",
          "bot"
        );
      });
      baris.appendChild(info);
      baris.appendChild(tombol);
      wrap.appendChild(baris);
    });
    pesanBox.appendChild(wrap);
    pesanBox.scrollTop = pesanBox.scrollHeight;
  }

  function tampilkanKeranjang() {
    if (keranjang.length === 0) {
      tambahPesan("Keranjang masih kosong. Lihat katalog dulu, lalu tekan tombol + Keranjang pada produk yang kamu mau.", "bot");
      return;
    }
    tambahPesan(logic.ringkasanOrder(keranjang, config.katalog, config.namaToko), "bot");
    var wrap = el("div", "cb-aksi");
    var pesan = logic.ringkasanOrder(keranjang, config.katalog, config.namaToko);
    var tautan = el("a", "cb-wa", "Kirim order ke WhatsApp admin");
    tautan.href = logic.tautanWhatsApp(config.whatsapp, pesan);
    tautan.target = "_blank";
    tautan.rel = "noopener noreferrer";
    var kosongkan = el("button", "cb-kosongkan", "Kosongkan keranjang");
    kosongkan.type = "button";
    kosongkan.addEventListener("click", function () {
      keranjang = [];
      tambahPesan("Keranjang dikosongkan.", "bot");
    });
    wrap.appendChild(tautan);
    wrap.appendChild(kosongkan);
    pesanBox.appendChild(wrap);
    pesanBox.scrollTop = pesanBox.scrollHeight;
  }

  function jawabIntent(intent) {
    switch (intent) {
      case "katalog":
      case "harga":
        tambahPesan(logic.teksKatalog(config.katalog), "bot");
        tambahTombolProduk();
        break;
      case "jam-buka":
        tambahPesan("Jam buka kami: " + config.jamBuka, "bot");
        break;
      case "lokasi":
        tambahPesan("Lokasi kami: " + config.lokasi + "\nPeta: " + config.mapsUrl, "bot");
        break;
      case "cara-pesan":
        tambahPesan(
          "Cara pesan: 1) Lihat katalog, 2) tekan + Keranjang pada produk, " +
          "3) ketik \"keranjang\", 4) tekan tombol WhatsApp untuk mengirim ringkasan order ke admin. " +
          "Admin yang akan mengonfirmasi stok dan pembayaran.",
          "bot"
        );
        break;
      case "pembayaran":
        // Fallback untuk config lama yang belum punya field pembayaran.
        tambahPesan(
          config.pembayaran ||
            "Soal pembayaran, admin yang akan mengonfirmasi lewat WhatsApp setelah order masuk.",
          "bot"
        );
        break;
      case "pengiriman":
        tambahPesan(
          config.pengiriman ||
            "Soal pengiriman dan ongkir, admin yang akan mengonfirmasi lewat WhatsApp setelah order masuk.",
          "bot"
        );
        break;
      case "keranjang":
        tampilkanKeranjang();
        break;
      case "sapa":
        tambahPesan(config.sapaan, "bot");
        break;
      case "terima-kasih":
        tambahPesan("Sama-sama. Kalau ada yang mau ditanyakan lagi, silakan.", "bot");
        break;
      default:
        tambahPesan(
          "Maaf, saya belum paham. Saya hanya bisa menjawab soal katalog, harga, jam buka, lokasi, cara pesan, pembayaran, pengiriman, dan keranjang. " +
          "Untuk pertanyaan lain, hubungi admin lewat WhatsApp.",
          "bot"
        );
    }
  }

  // ---------- Quick reply ----------
  QUICK_REPLIES.forEach(function (qr) {
    var tombol = el("button", "cb-chip", qr.label);
    tombol.type = "button";
    tombol.addEventListener("click", function () {
      tambahPesan(qr.label, "pengguna");
      jawabIntent(qr.intent);
    });
    quickBox.appendChild(tombol);
  });

  // ---------- Interaksi ----------
  var sudahSapa = false;
  launcher.addEventListener("click", function () {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      if (!sudahSapa) {
        sudahSapa = true;
        tambahPesan(config.sapaan, "bot");
      }
      input.focus();
    }
  });
  tombolTutup.addEventListener("click", function () {
    panel.hidden = true;
    launcher.focus();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var teks = input.value.trim();
    if (!teks) return;
    input.value = "";
    tambahPesan(teks, "pengguna");
    jawabIntent(logic.cocokkanIntent(teks));
  });
})();
