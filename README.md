# Chatbot FAQ UMKM

Chatbot tanya jawab sederhana untuk website usaha kecil. Pelanggan bisa bertanya soal katalog, harga, jam buka, lokasi, cara pesan, pembayaran, dan pengiriman, menyusun keranjang dari katalog, lalu mengirim ringkasan order ke WhatsApp admin.

Vanilla HTML, CSS, dan JavaScript. Tanpa build step, tanpa dependensi, tanpa server. Tempel di website mana pun.

Demo di `index.html` memakai toko fiktif berlabel contoh, Kedai Kopi Senja. Tokonya tidak nyata.

## Cara pakai, 3 langkah

1. Salin empat file ini ke website kamu: `config.js`, `logic.js`, `chatbot.js`, `chatbot.css`.
2. Ganti isi `config.js` dengan data toko kamu, terutama nomor WhatsApp. Nomor `6281200000000` di file itu hanya contoh dan wajib diganti.
3. Tempel potongan ini sebelum `</body>` di halaman kamu:

```html
<link rel="stylesheet" href="chatbot.css" />
<script src="config.js"></script>
<script src="logic.js"></script>
<script src="chatbot.js"></script>
```

Selesai. Tombol "Tanya toko" muncul di pojok kanan bawah.

Untuk mencoba demo lokal, buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

lalu buka `http://localhost:8000`.

## Cara ganti config

Semua data toko ada di satu file, `config.js`:

- `namaToko`, nama yang tampil di kepala chat
- `sapaan`, pesan pertama dari chatbot
- `jamBuka`, teks jam operasional
- `lokasi` dan `mapsUrl`, alamat dan tautan peta
- `pembayaran`, teks metode bayar yang diterima toko. Boleh dikosongkan, chatbot akan mengarahkan ke admin
- `pengiriman`, teks cara pengiriman dan ongkir. Boleh dikosongkan, chatbot akan mengarahkan ke admin
- `whatsapp`, nomor admin format `62xxxxxxxxxxx` tanpa tanda `+` dan tanpa spasi
- `katalog`, daftar produk. Tiap produk punya `id` unik, `nama`, `harga` dalam rupiah berupa angka, dan `satuan`

Contoh menambah produk:

```js
{ id: "es-teh", nama: "Es Teh Manis", harga: 5000, satuan: "gelas" },
```

## Cara kerja

- Quick reply untuk katalog, harga, jam buka, lokasi, cara pesan, pembayaran, pengiriman, dan keranjang
- Pertanyaan bebas dicocokkan dengan kata kunci bahasa Indonesia di `logic.js`
- Keranjang disusun dari tombol "+ Keranjang" pada daftar produk
- Ringkasan order membuka tautan `wa.me` dengan pesan yang sudah terisi, pelanggan tinggal menekan kirim di WhatsApp
- Logika murni, pencocokan intent, format rupiah, keranjang, dan ringkasan order, terpisah di `logic.js` dan dites dengan tes bawaan Node:

```bash
node --test
```

## Batasan, dibaca dulu

- Ini **rule-based, bukan AI**. Chatbot hanya memahami kata kunci yang sudah ditentukan. Pertanyaan di luar itu dijawab dengan pengakuan tidak paham dan arahan ke admin.
- Tidak ada pembayaran, stok, atau pencatatan order otomatis. Order berakhir sebagai pesan WhatsApp, admin yang mengonfirmasi stok dan pembayaran.
- Keranjang hilang saat halaman dimuat ulang, karena tidak disimpan di mana pun.
- Tidak ada data yang dikirim ke server mana pun. Satu-satunya tautan keluar adalah `wa.me` saat pelanggan sendiri menekan tombol kirim order.

## Lisensi

MIT, lihat [LICENSE](LICENSE). Bebas dipakai untuk usaha kamu, termasuk komersial.
