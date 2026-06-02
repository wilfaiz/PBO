# Guest Book - Spring Boot

Aplikasi guest book sederhana yang bisa dijalankan langsung dari:

`GuestbookApplication.java`

## Fitur
- Kirim nama, email, dan pesan
- Simpan ke MySQL
- Tampilkan daftar pesan
- Tanpa Tomcat manual, karena Spring Boot sudah memakai embedded server

## Cara pakai
1. Jalankan XAMPP
2. Buka phpMyAdmin
3. Buat database `guestbook_db`
4. Import `sql/guestbookdb.sql`
5. Sesuaikan username/password MySQL di `src/main/resources/application.properties`
6. Jalankan class:
   `com.example.guestbook.GuestbookApplication`

## URL
- `http://localhost:8080`

## Catatan
Kalau MySQL root kamu pakai password, isi di `application.properties`.
Kalau password kosong, biarkan kosong.
