"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const logic = require("../logic.js");
const config = require("../config.js");

test("formatRupiah memformat ribuan dengan titik", () => {
  assert.equal(logic.formatRupiah(15000), "Rp15.000");
  assert.equal(logic.formatRupiah(1000000), "Rp1.000.000");
  assert.equal(logic.formatRupiah(0), "Rp0");
  assert.equal(logic.formatRupiah(999), "Rp999");
});

test("cocokkanIntent mengenali pertanyaan umum bahasa Indonesia", () => {
  assert.equal(logic.cocokkanIntent("lihat katalog dong"), "katalog");
  assert.equal(logic.cocokkanIntent("harganya berapa?"), "harga");
  assert.equal(logic.cocokkanIntent("buka jam berapa kak"), "jam-buka");
  assert.equal(logic.cocokkanIntent("lokasinya di mana"), "lokasi");
  assert.equal(logic.cocokkanIntent("cara pesan gimana"), "cara-pesan");
  assert.equal(logic.cocokkanIntent("keranjang saya"), "keranjang");
  assert.equal(logic.cocokkanIntent("halo kak"), "sapa");
  assert.equal(logic.cocokkanIntent("terima kasih"), "terima-kasih");
});

test("cocokkanIntent mengenali pembayaran dan pengiriman", () => {
  assert.equal(logic.cocokkanIntent("bisa bayar pakai qris?"), "pembayaran");
  assert.equal(logic.cocokkanIntent("pembayarannya gimana kak"), "pembayaran");
  assert.equal(logic.cocokkanIntent("bisa cod tidak"), "pembayaran");
  assert.equal(logic.cocokkanIntent("ongkirnya berapa?"), "pengiriman");
  assert.equal(logic.cocokkanIntent("bisa diantar ke rumah?"), "pengiriman");
  assert.equal(logic.cocokkanIntent("pengiriman berapa lama"), "pengiriman");
  // "berapa" saja tetap harga, bukan pengiriman
  assert.equal(logic.cocokkanIntent("kopi susu berapa"), "harga");
});

test("config contoh punya teks pembayaran dan pengiriman berlabel contoh", () => {
  assert.match(config.pembayaran, /contoh/i);
  assert.match(config.pengiriman, /contoh/i);
});

test("cocokkanIntent jujur saat tidak paham", () => {
  assert.equal(logic.cocokkanIntent("cuaca hari ini gimana"), "tidak-paham");
  assert.equal(logic.cocokkanIntent(""), "tidak-paham");
  assert.equal(logic.cocokkanIntent(null), "tidak-paham");
});

test("keranjang menambah, mengurangi, dan tidak mengubah input", () => {
  const awal = [];
  const satu = logic.tambahKeKeranjang(awal, "kopi-susu", 2);
  assert.deepEqual(awal, []);
  assert.deepEqual(satu, [{ id: "kopi-susu", jumlah: 2 }]);
  const dua = logic.tambahKeKeranjang(satu, "kopi-susu", 1);
  assert.deepEqual(dua, [{ id: "kopi-susu", jumlah: 3 }]);
  const kosong = logic.tambahKeKeranjang(dua, "kopi-susu", -3);
  assert.deepEqual(kosong, []);
});

test("totalKeranjang menghitung dari katalog config", () => {
  const keranjang = [
    { id: "kopi-susu", jumlah: 2 },
    { id: "roti-bakar", jumlah: 1 },
    { id: "tidak-ada", jumlah: 5 },
  ];
  assert.deepEqual(logic.totalKeranjang(keranjang, config.katalog), {
    total: 40000,
    jumlahItem: 3,
  });
});

test("ringkasanOrder menyusun pesan siap kirim", () => {
  const pesan = logic.ringkasanOrder(
    [{ id: "kopi-susu", jumlah: 2 }],
    config.katalog,
    config.namaToko,
    "Rina"
  );
  assert.match(pesan, /Kopi Susu Senja x2 = Rp30\.000/);
  assert.match(pesan, /Total: Rp30\.000/);
  assert.match(pesan, /Nama: Rina/);
});

test("tautanWhatsApp membersihkan nomor dan mengenkode pesan", () => {
  const url = logic.tautanWhatsApp("+62 812-0000-0000", "Halo, mau pesan 2 kopi");
  assert.equal(url, "https://wa.me/6281200000000?text=Halo%2C%20mau%20pesan%202%20kopi");
});

test("config contoh memakai nomor placeholder yang jelas", () => {
  assert.equal(config.whatsapp, "6281200000000");
  assert.ok(config.katalog.length >= 3);
  assert.match(config.namaToko, /Contoh/);
});
