# SkinExpert — Sistem Pakar Skrining Awal Masalah Kulit

**Nama:** Nasrudin Ali Albana  
**NIM:** 241011402086  
**Metode:** Forward Chaining  
**Teknologi:** HTML, CSS, JavaScript (website statis)

## 1. Deskripsi
Website pembelajaran yang menerima pilihan gejala, mencocokkan fakta dengan aturan IF–THEN, lalu menampilkan pola kemungkinan, fakta yang terpenuhi, dan aturan aktif (*fired rules*).

> **Disclaimer:** Aplikasi hanya untuk edukasi. Hasil bukan diagnosis medis, bukan saran pengobatan, dan tidak menggantikan pemeriksaan dokter/tenaga kesehatan.

## 2. Cara Menjalankan
Tidak perlu instal library. Ekstrak folder, buka `index.html` dengan browser. Untuk pengembangan, buka folder di VS Code dan gunakan ekstensi Live Server.

## 3. Struktur Folder
- `index.html`: halaman utama.
- `css/style.css`: tampilan responsif.
- `js/knowledge-base.js`: fakta dan aturan IF–THEN.
- `js/inference-engine.js`: mesin Forward Chaining.
- `js/app.js`: antarmuka dan hasil penelusuran.
- `tests/test_cases.json`: delapan skenario pengujian.

## 4. Basis Pengetahuan
| Kode | Gejala |
|---|---|
| G01 | Komedo atau jerawat |
| G02 | Bintik/benjolan seperti jerawat |
| G03 | Kulit berminyak |
| G04 | Kulit gatal |
| G05 | Kulit kering, merah, atau bersisik |
| G06 | Keluhan setelah paparan produk/bahan |
| G07 | Perih atau seperti terbakar |
| G08 | Ruam lingkaran dengan tengah lebih terang |
| G09 | Ruam lingkaran dan bersisik |
| G10 | Gatal lebih berat pada malam hari |
| G11 | Kontak dekat juga mengalami keluhan |
| G12 | Bintil/garis kecil di sela jari/pergelangan |

| Aturan | IF (semua wajib terpenuhi) | THEN |
|---|---|---|
| R01 | G01 AND G03 | Pola gejala berkaitan dengan jerawat |
| R02 | G04 AND G05 AND G06 | Pola gejala berkaitan dengan dermatitis kontak |
| R03 | G04 AND G08 AND G09 | Pola gejala berkaitan dengan kurap/tinea |
| R04 | G04 AND G10 AND G11 AND G12 | Pola gejala berkaitan dengan skabies/kudis |

Aturan merupakan penyederhanaan untuk demonstrasi tugas, bukan kriteria diagnosis klinis.

## 5. Metode Inferensi dan Contoh
Forward Chaining dimulai dari fakta yang dipilih. Mesin memeriksa aturan; jika seluruh fakta di bagian IF tersedia, aturan aktif dan bagian THEN menjadi kesimpulan sementara. Contoh: pilihan G04, G08, G09 memenuhi seluruh premis R03, sehingga R03 aktif.

## 6. Explanation Facility
Hasil menunjukkan gejala yang dipilih, ID aturan aktif, fakta IF yang terpenuhi, penjelasan aturan, dan kesimpulan. Jika tidak ada aturan cocok, sistem menyampaikan bahwa basis pengetahuan belum menemukan aturan yang sesuai.

## 7. Skenario Pengujian
| No. | Input | Hasil yang diharapkan |
|---|---|---|
| 1 | G01, G03 | R01 aktif |
| 2 | G04, G05, G06 | R02 aktif |
| 3 | G04, G08, G09 | R03 aktif |
| 4 | G04, G10, G11, G12 | R04 aktif |
| 5 | G01 | Tidak ada aturan cocok |
| 6 | G04, G05 | Tidak ada aturan cocok |
| 7 | G04, G08, G09, G10 | R03 aktif saja |
| 8 | Tidak memilih gejala | Input kosong ditolak |

Jalankan skenario dengan memilih gejala pada website dan cocokkan hasil dengan tabel.

## 8. Referensi
Ringkasan gejala umum merujuk pada:
1. NHS — Contact dermatitis: https://www.nhs.uk/conditions/contact-dermatitis/symptoms/
2. NHS — Scabies: https://www.nhs.uk/conditions/Scabies/
3. CDC — Symptoms of Ringworm: https://www.cdc.gov/ringworm/signs-symptoms/index.html
4. NHS — Acne: https://www.nhs.uk/conditions/acne/

Aturan sistem disederhanakan untuk tujuan pembelajaran, bukan diagnosis/pengobatan.

## 9. Deploy Gratis ke GitHub Pages
1. Buat repository GitHub bernama `sistem-pakar-kulit-web`.
2. Upload **seluruh isi folder ini** ke root repository (termasuk `index.html`, folder `css`, dan folder `js`).
3. Atur repository menjadi **Public**.
4. Buka **Settings → Pages**.
5. Di **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
7. Tunggu proses deploy selesai. Link website akan muncul di halaman Pages, biasanya `https://USERNAME.github.io/sistem-pakar-kulit-web/`.
8. Kirim link website ke dosen. Sertakan juga link repository agar source code dan README bisa diperiksa.

Pastikan `index.html` berada langsung di root repository.
