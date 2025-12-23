# Laporan Praktikum 7 - Hardening API (Orders Service)

**Nama:** Indina Nor Azizah  
**NIM:** 230104040218  
**Resource UTS:** Orders

---

## Deskripsi
Proyek ini adalah pengembangan dari tugas UTS (Orders API) yang telah diperkuat (hardening) menggunakan berbagai middleware keamanan, logging, dan monitoring sesuai dengan standar best practice Node.js.

## Fitur Hardening
1. **Security Headers**: Menggunakan `helmet` untuk melindungi aplikasi dari kerentanan umum.
2. **CORS**: Pembatasan akses origin untuk keamanan lintas domain.
3. **Rate Limiting**: Membatasi jumlah request untuk mencegah serangan Brute Force/DDoS.
4. **HTTP Logging**: Menggunakan `morgan` untuk mencatat setiap aktivitas request di terminal.
5. **Monitoring**: Endpoint `/api/health` untuk memantau status server.
6. **Global Error Handling**: Middleware terpusat untuk menangani error secara rapi dalam format JSON.

## Cara Menjalankan Proyek
1. Clone atau ekstrak folder proyek.
2. Buka terminal di VS Code.
3. Jalankan `npm install` untuk memasang dependencies.
4. Pastikan file `.env` sudah terkonfigurasi.
5. Jalankan server dengan perintah:
   ```bash
   node src/app.js
   
---

### 2. Buat Folder Evidence
Agar rapi dan dosen mudah memeriksa, buat folder baru di VS Code:
1. Klik kanan di area kosong file explorer VS Code.
2. Pilih **New Folder**, beri nama `evidence`.
3. Simpan semua 9 screenshot hasil Postman kamu ke dalam folder ini. 

**Tips Penamaan Screenshot agar Teratur:**
* `01-get-all-orders.png`
* `02-get-order-by-id.png`
* `03-get-order-not-found.png`
* `04-post-create-order.png`
* `05-put-update-order.png`
* `06-delete-order.png`
* `07-get-info-service.png` (Penting: Pastikan nama/NIM kamu terlihat)
* `08-get-health-check.png`
* `09-unknown-endpoint-404.png`



---

### Langkah Terakhir Sebelum Dikumpulkan:
1.  **Cek sekali lagi:** Pastikan semuanya sudah selesai dan memenuhi syarat lalu up ke akun github