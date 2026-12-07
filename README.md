# FITSPACE — Gym Membership, Workout Planner & Community

Proyek tugas akhir Cyber Academy Web Development. FITSPACE menggabungkan sistem membership gym, empat panduan latihan, workout planner personal, dan komunitas berbagi template program latihan.

## Fitur aplikasi

### 1. Akun dan membership
- Register dan login.
- Password disimpan menggunakan hash bcryptjs.
- Autentikasi JWT Bearer Token.
- Setelah register/login, pengguna harus memilih paket dan mengonfirmasi pembayaran simulasi sebelum dashboard terbuka.
- Paket: Trial 1 minggu (Rp65.000), Premium 1 bulan (Rp250.000), Premium 3 bulan (Rp750.000), dan Premium 1 tahun (Rp3.000.000, dihitung dari empat paket 3 bulan untuk simulasi).
- Masa aktif dihitung oleh backend sejak konfirmasi. Pembayaran tidak terhubung ke payment gateway sungguhan.
- Endpoint fitur member memakai middleware backend; menyembunyikan tampilan di frontend bukan satu-satunya pengamanan.

### 2. Empat panduan gym
1. Mengenal Peralatan dan Area Gym: area kardio, dumbbell, barbell, mesin beban, dan cable machine.
2. Panduan Memulai Latihan di Gym: persiapan, pemanasan, pemilihan beban, set, repetisi, pendinginan, dan evaluasi.
3. Etika dan Keamanan Berlatih di Gym: penggunaan alat, bergantian, kebersihan, dan keselamatan.
4. Training Plan: pembagian latihan, contoh jadwal mingguan, istirahat, dan evaluasi program.

### 3. My Workout Schedule
- Membuat jadwal berdasarkan hari Senin–Minggu.
- Menamai sesi latihan atau membiarkannya sebagai Rest Day.
- Menambah gerakan dengan jumlah set dan repetisi.
- Checklist gerakan yang selesai dan progress harian.
- Mengedit daftar gerakan melalui penambahan gerakan, serta menghapus jadwal.
- Data jadwal dipisahkan berdasarkan pemilik akun.

### 4. Community Workout Templates
- Melihat template yang dibagikan member.
- Membuat dan membagikan template dengan level Beginner, Intermediate, atau Advanced.
- Menyalin template ke hari kosong di workout planner.
- Menghapus template milik sendiri.
- Salinan menjadi data terpisah sehingga perubahan pada salinan tidak mengubah template asli.

## Teknologi
- Frontend: Next.js 15, React 19, CSS.
- Backend: Node.js dan Express 4.
- Autentikasi: JWT.
- Password hashing: bcryptjs.
- Container: Docker dan Docker Compose.
- Penyimpanan: array di memori backend (data akan kembali kosong jika proses/container API dimulai ulang; belum menggunakan database).

## Menjalankan dengan Docker
1. Pastikan Docker Desktop aktif.
2. Salin `.env.example` menjadi `.env`.
3. Isi `JWT_SECRET` dengan secret acak minimal 32 karakter.
4. Jalankan dari folder utama:
   ```bash
   docker compose config --quiet
   docker compose up -d --build
   ```
5. Buka:
   - Frontend: http://localhost:3000
   - Health API: http://localhost:4000/health
6. Mematikan aplikasi:
   ```bash
   docker compose down
   ```

## Endpoint API utama
Semua endpoint di bawah selain health, register, login, dan daftar paket memerlukan header `Authorization: Bearer <token>`.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/auth/register` | Registrasi |
| POST | `/api/auth/login` | Login |
| GET | `/api/me` | Profil dan status membership |
| GET | `/api/membership/plans` | Daftar paket |
| POST | `/api/membership/select` | Memilih paket |
| POST | `/api/membership/confirm` | Konfirmasi pembayaran simulasi |
| GET | `/api/contents` | Daftar panduan (member aktif) |
| GET | `/api/contents/:id` | Detail panduan (member aktif) |
| GET/POST | `/api/schedules` | Melihat/membuat jadwal (member aktif) |
| PUT/DELETE | `/api/schedules/:id` | Memperbarui/menghapus jadwal sendiri |
| GET/POST | `/api/templates` | Melihat/membagikan template |
| POST | `/api/templates/:id/copy` | Menyalin template ke planner |
| DELETE | `/api/templates/:id` | Menghapus template sendiri |
| GET/POST | `/api/visits` | Melihat riwayat/check-in simulasi |

## Pengujian API
Gunakan Postman collection `postman/FitSpace.postman_collection.json`. Alur pengujian: register atau login, simpan token JWT, pilih paket, konfirmasi membership, lalu uji panduan, workout planner, dan community templates. Endpoint member harus mengembalikan HTTP 403 jika dipanggil sebelum membership aktif.

## Catatan
- Harga dan pembayaran hanya simulasi untuk kebutuhan tugas akhir.
- Data disimpan sementara di memori; untuk deployment nyata perlu database, payment gateway, validasi operasional tambahan, serta pengelolaan masa aktif dan transaksi yang persisten.
