# BACA DULU — Website Print & Scan Resi Pro

Landing page untuk menjual aplikasi **Print & Scan Resi Pro** (Rp149.000 sekali bayar) ke seller Shopee, TikTok Shop, dan Tokopedia.
Pemilik: Muri. File ini ditujukan untuk manusia **dan agen AI** yang diminta mereview atau mengubah website.

## Link

| Apa | Link |
|---|---|
| Website utama (live) | https://printscanresi.pages.dev |
| Preview draf terbaru | https://draf.printscanresi.pages.dev |
| Checkout Mayar (aktif setelah KYC disetujui, perkiraan ~22 Des 2026) | https://print-scan-resi-pro.myr.id/pl/print-scan-resi-pro |
| Screenshot terbaru (desktop + mobile) | [`review/screenshot/`](review/screenshot/) |

## Isi repo

| Folder/file | Isi | Tayang di web? |
|---|---|---|
| `site/index.html` | Landing page (HTML + CSS + sedikit JS, tanpa framework) | Ya |
| `site/akses-pembeli.html` | Halaman setelah bayar (`/akses-pembeli`), noindex | Ya |
| `draf/privasi.html` | Kebijakan privasi. Belum tayang: nama lengkap, email, tanggal belum diisi | Belum |
| `review/screenshot/` | Screenshot per bagian. `*-1-layar-pertama.png` = above the fold | Tidak |
| `tools/screenshot.mjs` | Membuat ulang screenshot (butuh Google Chrome) | Tidak |

Hosting: Cloudflare Pages, project `printscanresi`. Folder yang dipublikasikan: `site/`.

## Fakta produk (sudah dikonfirmasi sesi pembuat aplikasi, Des 2026)

- Komputer **Windows 10/11 64-bit** untuk mencetak, **1 komputer pencetak per toko**. HP **Android 8+** untuk scan, boleh banyak.
- Marketplace: **Shopee, TikTok Shop, dan Tokopedia**. Tokopedia dinyatakan didukung oleh pemilik (14 Des 2026) karena resinya diunduh dari Seller Center TikTok Shop dengan format yang sama.
  Catatan sesi aplikasi: belum ada resi Tokopedia asli yang diuji. Bila formatnya persis TikTok, resi terbaca tetapi tercatat sebagai platform "TikTok" (rekap/Sheet); bila sedikit beda, file ditahan sebagai "format tidak dikenal".
- Cetak otomatis dari folder unduhan (tanpa buka PDF manual), tahan resi yang sudah pernah dicetak, semua cetakan tercatat.
- Resi dicetak ulang dengan info diperbesar: nama produk, SKU, variasi, jumlah, catatan pembeli.
- Picklist, padanan SKU gudang, bundling.
- Scan HP: peringatan dobel dan "belum tercatat dicetak". Laporan Cocokkan: dicetak vs discan.
- Retur: scan paket retur yang datang + kapan dulu dikirim. **Pencocokan otomatis dengan daftar retur Seller Centre = "segera"**, belum ada.
- Data: PDF tetap di PC; data barang (bukan nama/alamat/telepon pembeli) ke Google Sheet di Google Drive **milik pembeli**. Tanpa API marketplace, tanpa login toko, tanpa server milik kami.
- Printer yang sudah diuji: Zebra ZD220 thermal 203 dpi. Printer lain belum diuji.
- Resi instant/sameday tanpa nomor resi belum bisa dicocokkan dengan scan.
- Nama file: installer `PrintScanResiPro-Pasang-0.3.0.exe` (57 MB, belum bertanda tangan → muncul peringatan SmartScreen), APK "Scan Resi Pro" (~26 MB), Sheet "Print & Scan Resi Pro - Data Toko".

## Klaim yang TIDAK boleh dipakai (belum benar / belum ada datanya)

- "Laporan/rekap per marketplace termasuk Tokopedia" (Tokopedia tercatat sebagai TikTok).
- Angka social proof apa pun (mis. "10.000+ resi", "dipakai 100 toko"). Tunggu angka asli dari pemilik.
- Testimoni karangan. Hanya testimoni asli dengan izin.
- "Pakai selamanya" → pakai "sekali bayar, tanpa biaya bulanan".
- Pemulihan cetak saat label/printer habis di tengah jalan (masih dikembangkan).
- "Mendukung semua printer", "cocok untuk omnichannel", "bisa tanpa internet".
- Kesan produk resmi Shopee/TikTok/Tokopedia/ekspedisi. Footer wajib memuat disclaimer.
- Foto produk/aplikasi buatan AI. Gambar di halaman harus foto/screenshot asli.

## Keputusan yang sudah diambil

- Nama produk: **Print & Scan Resi Pro**. Harga **Rp149.000** sekali bayar.
- Pembayaran lewat **Mayar**; selama KYC diproses, tombol Beli dan bagian "Cara membeli" mengarah ke **WhatsApp 0821-1222-3843**.
- Gaya: Bahasa Indonesia, lugas, tanpa emoji, HTML/CSS murni (cepat di HP).

## Masih menunggu pemilik

1. Angka nyata untuk social proof (resi per hari, sejak kapan dipakai).
2. Foto asli resi sebelum vs sesudah + screenshot aplikasi (WebP, < 150 KB, `width`/`height`, `loading="lazy"` kecuali gambar hero).
3. Domain merek usaha (syarat verifikasi Google OAuth) + email kontak untuk halaman privasi.

## Cara memberi masukan

Tulis saran dengan merujuk bagian halaman (mis. "Hero", "Kalkulator retur", "FAQ"). Perubahan ke `site/` akan ditinjau sebelum tayang.
