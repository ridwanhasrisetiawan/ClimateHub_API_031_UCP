![Uploading Screenshot 2026-08-24 212137.png…]()
<img width="1153" height="1198" alt="Screenshot 2026-08-24 212055" src="https://github.com/user-attachments/assets/e3384d2f-a649-45f1-a694-48b77173d036" />
<img width="1153" height="1198" alt="Screenshot 2026-08-24 210330" src="https://github.com/user-attachments/assets/18a0fb85-4163-4370-b0c2-b2b89d41c066" />
<img width="1150" height="1198" alt="Screenshot 2026-08-24 210235" src="https://github.com/user-attachments/assets/a399c77d-91e2-4ca2-a45e-dd95281b68a3" />
<img width="1148" height="1196" alt="Screenshot 2026-08-24 205516" src="https://github.com/user-attachments/assets/3bf8b4c1-991d-4373-b7c6-e4b159879b40" />
<img width="1145" height="1198" alt="Screenshot 2026-08-24 210109" src="https://github.com/user-attachments/assets/6f42c755-ab5d-44d5-bb9f-870983d129ef" />
<img width="1155" height="1198" alt="Screenshot 2026-08-24 204812" src="https://github.com/user-attachments/assets/4a87fa9e-17ca-4057-8be9-d44d98d72e3f" />
<img width="1151" height="1197" alt="Screenshot 2026-08-24 204749" src="https://github.com/user-attachments/assets/459d3e98-bf60-4da8-bfbe-6bd7a4ec911d" />



































# ClimateHub API

ClimateHub API adalah contoh SaaS (Software as a Service) penyedia data cuaca. Aplikasi lain dapat mengambil data melalui REST API menggunakan API Key. Dashboard/akun menggunakan JWT.

## Tech Stack
- Express.js
- PostgreSQL / Supabase
- JWT
- API Key + SHA-256 hash
- Vercel

## Database
Project ini sengaja menggunakan tepat **2 tabel**:
1. `users` — akun, password hash, dan API key hash.
2. `weather_data` — 120 record data cuaca kompleks.

`weather_data.created_by` menjadi foreign key ke `users.id` untuk mencatat sumber/pengelola dataset.

## Data
Tersedia 120 data cuaca dari 20 kota Indonesia dengan atribut: koordinat, timezone, elevasi, waktu observasi, temperatur, feels-like, kelembapan, tekanan, kecepatan/arah angin, curah hujan, cloud cover, UV, visibility, kondisi, AQI, dew point, dan deskripsi.

## Jalankan lokal
```bash
npm install
copy .env.example .env
# isi DATABASE_URL dan JWT_SECRET
npm run seed
npm run dev
```

## Akun demo setelah seed
- Email: `demo@climatehub.test`
- Password: `Password123!`
- API Key: `ch_live_demo_climatehub_2026`

Untuk tugas nyata, ganti kredensial demo sebelum repository dipublikasikan.

## Endpoint
- `POST /api/v1/auth/register` — register + menerima API key
- `POST /api/v1/auth/login` — login, menghasilkan JWT
- `GET /api/v1/profile` — JWT
- `POST /api/v1/auth/regenerate-key` — JWT
- `POST /api/v1/auth/revoke-key` — JWT
- `GET /api/v1/weather` — API Key, filter + pagination
- `GET /api/v1/cities` — API Key
- `GET /api/v1/weather/summary` — API Key
- `GET /health` — public

Contoh:
```http
GET /api/v1/weather?city=Yogyakarta&min_temp=25&limit=10
x-api-key: ch_live_xxxxxxxxx
```

## Deploy Vercel
1. Push project ke GitHub.
2. Import repository ke Vercel.
3. Set environment variables `DATABASE_URL` dan `JWT_SECRET`.
4. Deploy.
5. Test `https://domain-vercel-kamu/health`.

## Supabase
Buat project PostgreSQL di Supabase, gunakan connection string PostgreSQL yang sesuai untuk serverless/transient connection, lalu jalankan `sql/schema.sql` atau `npm run seed` dari lingkungan yang dapat terhubung ke database.
