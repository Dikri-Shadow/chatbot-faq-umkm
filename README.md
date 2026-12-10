# Chatbot FAQ UMKM

**▶ Coba demo langsung, tanpa pasang apa pun: https://dikri-shadow.github.io/chatbot-faq-umkm/**

Bisa dibuka dari HP. Tekan tombol **Tanya toko** di pojok kanan bawah, tanya katalog atau harga, susun keranjang, lalu lihat ringkasan order yang siap dikirim ke WhatsApp. Demo memakai toko fiktif berlabel contoh, Kedai Kopi Senja. Tokonya tidak nyata.

Chatbot tanya jawab sederhana untuk website usaha kecil. Pelanggan bisa bertanya soal katalog, harga, jam buka, lokasi, cara pesan, pembayaran, dan pengiriman, menyusun keranjang dari katalog, lalu mengirim ringkasan order ke WhatsApp admin.

Vanilla HTML, CSS, dan JavaScript. Tanpa build step, tanpa dependensi, tanpa server. Tempel di website mana pun.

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

## Ganti jadi toko kamu, kira-kira 5 menit

Tidak perlu paham pemrograman. Semua yang diganti ada di satu file, `config.js`. Buka file itu, lalu ubah tulisan di antara tanda kutip, satu per satu:

1. `namaToko` — ganti `Kedai Kopi Senja (Contoh)` jadi nama toko kamu.
2. `whatsapp` — ganti `6281200000000` jadi nomor WhatsApp admin toko kamu. Awali `62`, tanpa `+`, tanpa spasi. Contoh: nomor `0812-3456-7890` ditulis `6281234567890`.
3. `jamBuka` dan `lokasi` — tulis jam buka dan alamat toko kamu apa adanya.
4. `katalog` — ganti daftar produk contoh jadi produk kamu. Satu produk satu baris, contohnya:

```js
{ id: "nasi-ayam", nama: "Nasi Ayam Geprek", harga: 15000, satuan: "porsi" },
```

   - `id`: nama pendek produk, huruf kecil, tanpa spasi, tiap produk beda.
   - `nama`: nama yang dibaca pelanggan.
   - `harga`: angka saja, tanpa titik dan tanpa `Rp`. Lima belas ribu ditulis `15000`.
   - `satuan`: misalnya `porsi`, `gelas`, `pcs`, atau `kg`.
   - Mau tambah produk? Salin satu baris, ganti isinya. Mau hapus? Hapus barisnya. Jangan lupa koma di akhir tiap baris.
5. Simpan, lalu muat ulang halaman demo. Tekan **Tanya toko**, tanya `katalog`, dan coba susun satu order sampai tombol WhatsApp muncul.

Kalau halaman kosong atau tombol tidak muncul, biasanya ada koma atau tanda kutip yang terhapus. Bandingkan dengan contoh di atas, atau unduh ulang `config.js` dari repo ini dan ulangi pelan-pelan.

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

## Sudah coba?

Kalau kamu memasang ini di toko atau website klien, cerita singkatnya sangat membantu: toko apa, bagian mana yang membingungkan, pertanyaan pelanggan apa yang belum bisa dijawab. Buka issue di https://github.com/Dikri-Shadow/chatbot-faq-umkm/issues — pertanyaan dan keluhan juga diterima di sana, itu bahan perbaikan berikutnya.

## Lisensi

MIT, lihat [LICENSE](LICENSE). Bebas dipakai untuk usaha kamu, termasuk komersial.
