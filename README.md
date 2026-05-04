# TikTakTuk Backend TK04

Backend ini dipakai untuk proyek **TikTakTuk TK04**. Tugas backend adalah melayani data untuk frontend TK03, menyimpan data ke PostgreSQL, dan menjadi tempat semua query SQL ditulis secara langsung tanpa ORM.

Stack utama backend ini:

- `ElysiaJS`
- `Bun`
- `TypeScript`
- `PostgreSQL`
- `pg`
- `@elysiajs/cors`

Arsitektur yang dipakai adalah **modular monolith**:

- Backend tetap **satu aplikasi**.
- Backend ini **bukan microservices**.
- Setiap fitur punya folder module sendiri.
- Tiap anggota tim bisa fokus di module masing-masing.
- Deployment lebih mudah karena cukup deploy satu backend.
- Struktur kode tetap rapi karena dipisah per fitur.

Backend ini **tidak memakai ORM** karena requirement TK04 mewajibkan **raw SQL**. Jadi:

- Jangan pakai Prisma
- Jangan pakai Sequelize
- Jangan pakai TypeORM
- Jangan pakai Drizzle ORM
- Jangan pakai ORM lain
- Semua query PostgreSQL ditulis langsung memakai `pg`

TK04 juga mewajibkan:

- Web app harus dideploy
- Database harus online PostgreSQL, misalnya Supabase, Neon, Railway, atau layanan sejenis
- Table, dummy data, trigger, dan stored procedure dibuat di PostgreSQL
- Error dari trigger/stored procedure PostgreSQL harus tampil di frontend
- Error tersebut harus berasal dari database, bukan dibuat ulang manual di backend

## Relationship with Frontend

Backend ini dibuat untuk mendukung frontend berikut:

```text
https://github.com/TikTakTuk-D-D4/TK03-TikTakTuk-D4-Frontend.git
```

Cara kerjanya sederhana:

- Frontend React + Vite jalan terpisah memakai `Node.js` dan `npm`
- Backend Elysia jalan terpisah memakai `Bun`
- Frontend memanggil backend lewat HTTP / REST API
- Backend menjalankan raw SQL ke PostgreSQL memakai `pg`

Port lokal yang dipakai saat development:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

Arsitektur singkat:

```text
React Frontend
      ↓ HTTP / REST API
Elysia Backend
      ↓ raw SQL with pg
PostgreSQL
```

Environment frontend harus mengarah ke backend:

```env
VITE_API_URL=http://localhost:3000
```

## Backend API Modules Matched to Frontend Features

Pembagian module backend sengaja dibuat mengikuti ownership fitur di frontend supaya anggota tim bisa kerja paralel tanpa terlalu sering bentrok file.

| Frontend Feature | Frontend Pages | Backend Module | API Prefix |
| --- | --- | --- | --- |
| `auth` | `/login`, `/register`, `/profile` | `auth` | `/api/auth` |
| `dashboard` | `/dashboard` | `dashboard` | `/api/dashboard` |
| `venue-event` | `/venues`, `/venues/create`, `/venues/edit/:id` | `venues` | `/api/venues` |
| `venue-event` | `/events`, `/events/create`, `/events/edit/:id` | `events` | `/api/events` |
| `artist-ticket-category` | `/artists` | `artists` | `/api/artists` |
| `artist-ticket-category` / `ticketCategories` | `/ticket-categories` | `ticket-categories` | `/api/ticket-categories` |
| `order-promotion` | `/orders` | `orders` | `/api/orders` |
| `order-promotion` | `/promotions` | `promotions` | `/api/promotions` |
| `ticket-seat` | `/tickets`, `/manage-tickets`, `/my-tickets` | `tickets` | `/api/tickets` |
| `ticket-seat` | `/seats` | `seats` | `/api/seats` |

Catatan penting:

- Beberapa route di repo saat ini masih berupa stub / placeholder
- Tabel di atas dipakai sebagai kontrak pembagian kerja tim
- Jika nama folder frontend dan backend berbeda sedikit, ikuti mapping di tabel ini

Penjelasan singkat:

- `Node.js` dan `npm` terutama dipakai untuk menjalankan frontend React + Vite
- `Bun` dipakai untuk menjalankan backend ini
- `PostgreSQL` bisa dipasang lokal, tetapi untuk TK04 lebih aman pakai database online seperti Supabase, Neon, atau Railway

## Required Dependencies

Sebelum mulai, minimal install:

- `Git`
- `Bun`
- `Node.js LTS`
- `VS Code` direkomendasikan
- PostgreSQL lokal optional

Yang wajib untuk backend:

- Punya `DATABASE_URL`
- `DATABASE_URL` bisa berasal dari Supabase, Neon, Railway, atau PostgreSQL lain

## Installation by Platform

### Windows

Download Git:

```text
https://git-scm.com/downloads/win
```

Setelah install, cek:

```powershell
git --version
```

Download Node.js versi LTS:

```text
https://nodejs.org/
```

Setelah install, cek:

```powershell
node -v
npm -v
```

Install Bun di PowerShell:

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Tutup lalu buka lagi terminal, lalu cek:

```powershell
bun -v
```

### macOS

Kalau Homebrew belum ada, install dari:

```text
https://brew.sh/
```

Install Git:

```bash
brew install git
git --version
```

Install Node.js:

```bash
brew install node
node -v
npm -v
```

Install Bun:

```bash
curl -fsSL https://bun.sh/install | bash
source ~/.zshrc
bun -v
```

Kalau shell Anda `bash`, pakai:

```bash
source ~/.bashrc
bun -v
```

### Linux Ubuntu/Debian

Install Git:

```bash
sudo apt update
sudo apt install -y git
git --version
```

Install Node.js dan npm:

```bash
sudo apt install -y nodejs npm
node -v
npm -v
```

Opsi yang lebih direkomendasikan untuk Node.js adalah `nvm`:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install --lts
nvm use --lts
node -v
npm -v
```

Install Bun:

```bash
curl -fsSL https://bun.sh/install | bash
source ~/.bashrc
bun -v
```

## Clone Repository

Clone backend:

```bash
git clone https://github.com/TikTakTuk-D-D4/TK04-TikTakTuk-D4-Backend.git
cd tiktaktuk_be
```

Clone frontend untuk referensi integrasi:
Kalau sudah ada di lokal, tidak perlu clone lagi. Lakukan **Git Pull** untuk perubahan terakhir.

```bash
git clone https://github.com/TikTakTuk-D-D4/TK03-TikTakTuk-D4-Frontend.git
cd TK03-TikTakTuk-D4-Frontend
npm install
npm run dev
```

Alamat lokal saat development:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

Keduanya jalan terpisah, jadi biasanya perlu **dua terminal**.

## Install Backend Dependencies

Masuk ke folder backend, lalu jalankan:

```bash
bun install
```

Kalau package `pg` belum ada atau error dependency:

```bash
bun add pg
bun add -d @types/pg
```

## Environment Setup

Buat file `.env` dari `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

Contoh isi `.env`:

```env
PORT=3000
DATABASE_URL=postgresql://username:password@host:5432/database
FRONTEND_URL=http://localhost:5173
JWT_SECRET=change-this-secret
NODE_ENV=development
```

Penjelasan variabel:

- `PORT`: port backend
- `DATABASE_URL`: connection string PostgreSQL dari Supabase / Neon / Railway / provider lain
- `FRONTEND_URL`: URL frontend untuk CORS
- `JWT_SECRET`: secret untuk token auth jika dipakai
- `NODE_ENV`: isi `development` atau `production`

## Running Backend Locally

Jalankan backend:

```bash
bun run dev
```

Target backend lokal:

```text
http://localhost:3000
```

Health check:

```text
http://localhost:3000/api/health
```

Tes dari browser:

```text
Open http://localhost:3000/api/health
```

Tes dengan `curl`:

```bash
curl http://localhost:3000/api/health
```

Tes di Windows PowerShell:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

Catatan:

- Health check di atas adalah target route backend TK04
- Beberapa file di repo mungkin masih stub, jadi pastikan entry server sudah memakai app utama project saat tim mulai integrasi penuh

## Running Frontend and Backend Together

Jalankan frontend dan backend di terminal terpisah.

Terminal 1:

```bash
cd <FRONTEND_FOLDER>
npm run dev
```

Terminal 2:

```bash
cd <BACKEND_FOLDER>
bun run dev
```

Alamatnya:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

`.env` frontend harus berisi:

```env
VITE_API_URL=http://localhost:3000
```

## Project Structure

Struktur kerja yang dipakai:

```text
src/
├── index.ts
├── app.ts
├── db/
│   └── pool.ts
├── shared/
│   ├── auth.ts
│   ├── env.ts
│   ├── errors.ts
│   └── response.ts
└── modules/
    ├── auth/
    │   ├── auth.routes.ts
    │   ├── auth.service.ts
    │   └── auth.repository.ts
    ├── dashboard/
    ├── venues/
    ├── events/
    ├── artists/
    ├── ticket-categories/
    ├── orders/
    ├── promotions/
    ├── tickets/
    └── seats/
```

Catatan:

- Repo saat ini bisa punya file tambahan
- Fokus utama tim ada di folder `src/modules/`
- Setiap module sebaiknya konsisten memakai pola `routes -> service -> repository`

## Modular Monolith Explanation

Sederhananya, modular monolith berarti:

- Backend ini tetap satu aplikasi
- Semua fitur masih jalan dalam satu server
- Bukan microservices
- Tetapi folder dan tanggung jawabnya dipisah per fitur

Keuntungan untuk tim:

- Tiap anggota tim bisa fokus ke module sendiri
- Lebih sedikit konflik file
- Lebih mudah tracing bug
- Lebih gampang deploy karena backend tetap satu

## File Responsibility

`routes.ts`

- Berisi endpoint API
- Menerima request dari frontend
- Mengirim response ke frontend

`service.ts`

- Berisi alur logic fitur
- Memanggil repository
- Menjadi jembatan antara route dan SQL

`repository.ts`

- Satu-satunya tempat menulis raw SQL
- Tidak boleh pakai ORM
- Semua query PostgreSQL ditulis di sini

`shared/`

- Berisi helper umum
- Contoh: error handler, auth helper, response helper, env helper

`db/pool.ts`

- Berisi koneksi PostgreSQL memakai `pg`

## API Route Plan

Daftar route di bawah dipakai sebagai plan / kontrak API tim. Sebagian route mungkin sudah ada, sebagian masih harus diimplementasikan.

### General

```text
GET /api/health
```

### Auth

```text
POST /api/auth/login
POST /api/auth/register
GET /api/auth/me
POST /api/auth/logout
```

### Dashboard

```text
GET /api/dashboard
```

### Venues

```text
GET /api/venues
GET /api/venues/:id
POST /api/venues
PATCH /api/venues/:id
DELETE /api/venues/:id
```

### Events

```text
GET /api/events
GET /api/events/:id
POST /api/events
PATCH /api/events/:id
DELETE /api/events/:id
```

### Artists

```text
GET /api/artists
GET /api/artists/:id
POST /api/artists
PATCH /api/artists/:id
DELETE /api/artists/:id
POST /api/events/:eventId/artists
DELETE /api/events/:eventId/artists/:artistId
```

### Ticket Categories

```text
GET /api/ticket-categories
GET /api/ticket-categories/:id
GET /api/events/:eventId/ticket-categories
GET /api/events/:eventId/ticket-categories/quota
POST /api/ticket-categories
PATCH /api/ticket-categories/:id
DELETE /api/ticket-categories/:id
```

### Orders

```text
GET /api/orders
GET /api/orders/:id
POST /api/orders
PATCH /api/orders/:id
DELETE /api/orders/:id
```

### Promotions

```text
GET /api/promotions
GET /api/promotions/:id
POST /api/promotions
PATCH /api/promotions/:id
DELETE /api/promotions/:id
POST /api/promotions/validate
```

### Tickets

```text
GET /api/tickets
GET /api/tickets/:id
GET /api/users/:userId/tickets
POST /api/tickets
PATCH /api/tickets/:id
DELETE /api/tickets/:id
```

### Seats

```text
GET /api/seats
GET /api/seats/:id
GET /api/venues/:venueId/seats
POST /api/seats
PATCH /api/seats/:id
DELETE /api/seats/:id
```

## Assignment Trigger and Stored Procedure Mapping

Bagian ini sangat penting karena berhubungan langsung dengan requirement TK04.

### Trigger Group 1 / Auth

- Cek username duplicate, case-insensitive
- Username hanya boleh huruf dan angka
- Error harus berasal dari trigger PostgreSQL

### Trigger Group 2 / Venues

- Cegah nama venue duplikat di kota yang sama, ignore case
- Cegah hapus venue jika masih punya event aktif

### Trigger Group 3 / Artists and Ticket Categories

- Validasi `artist_id` harus ada
- Validasi `event_id` harus ada
- Cegah artist duplikat di event yang sama
- Tampilkan sisa kuota ticket category berdasarkan `event_id`

### Trigger Group 4 / Orders and Promotions

- Validasi promotion ada
- Validasi limit penggunaan promotion
- Validasi tanggal promotion terhadap tanggal event

### Trigger Group 5 / Seats and Tickets

- Cegah hapus seat yang sudah assigned / occupied
- Cegah create ticket kalau kuota ticket category sudah penuh

Aturan backend:

- Jangan bikin ulang manual error message dari trigger di backend
- Biarkan PostgreSQL trigger / stored procedure melempar error aslinya
- Backend cukup menangkap lalu mengembalikan message itu ke frontend

## Response Format

Format response sukses:

```json
{
  "success": true,
  "data": []
}
```

Format response error:

```json
{
  "success": false,
  "message": "ERROR: Username \"user123\" sudah terdaftar, gunakan username lain."
}
```

Frontend harus membaca field `message` lalu menampilkannya ke user.

## How to Work on a Feature

Contoh untuk module `venues`:

1. Buka folder:

```text
src/modules/venues/
```

2. Edit file:

```text
venues.routes.ts
venues.service.ts
venues.repository.ts
```

3. Tulis SQL **hanya** di:

```text
venues.repository.ts
```

4. Test endpoint:

```bash
curl http://localhost:3000/api/venues
```

Windows PowerShell:

```powershell
Invoke-RestMethod http://localhost:3000/api/venues
```

Panduan singkat module lain:

| Module | Folder | File yang diedit | Quick test |
| --- | --- | --- | --- |
| `auth` | `src/modules/auth/` | `auth.routes.ts`, `auth.service.ts`, `auth.repository.ts` | `curl http://localhost:3000/api/auth/me` |
| `dashboard` | `src/modules/dashboard/` | `dashboard.routes.ts`, `dashboard.service.ts`, `dashboard.repository.ts` | `curl http://localhost:3000/api/dashboard` |
| `events` | `src/modules/events/` | `events.routes.ts`, `events.service.ts`, `events.repository.ts` | `curl http://localhost:3000/api/events` |
| `artists` | `src/modules/artists/` | `artists.routes.ts`, `artists.service.ts`, `artists.repository.ts` | `curl http://localhost:3000/api/artists` |
| `ticket-categories` | `src/modules/ticket-categories/` | `ticket-categories.routes.ts`, `ticket-categories.service.ts`, `ticket-categories.repository.ts` | `curl http://localhost:3000/api/ticket-categories` |
| `orders` | `src/modules/orders/` | `orders.routes.ts`, `orders.service.ts`, `orders.repository.ts` | `curl http://localhost:3000/api/orders` |
| `promotions` | `src/modules/promotions/` | `promotions.routes.ts`, `promotions.service.ts`, `promotions.repository.ts` | `curl http://localhost:3000/api/promotions` |
| `tickets` | `src/modules/tickets/` | `tickets.routes.ts`, `tickets.service.ts`, `tickets.repository.ts` | `curl http://localhost:3000/api/tickets` |
| `seats` | `src/modules/seats/` | `seats.routes.ts`, `seats.service.ts`, `seats.repository.ts` | `curl http://localhost:3000/api/seats` |

Windows PowerShell untuk module lain tinggal ganti URL:

```powershell
Invoke-RestMethod http://localhost:3000/api/<module-name>
```

## Suggested Team Division

Pembagian ini disarankan karena cocok dengan frontend feature folder dan trigger group:

### Member 1

- `auth`
- `dashboard`
- trigger group 1

### Member 2

- `venues`
- `events`
- trigger group 2

### Member 3

- `artists`
- `ticket-categories`
- trigger group 3

### Member 4

- `orders`
- `promotions`
- trigger group 4

### Member 5

- `tickets`
- `seats`
- trigger group 5

## Git Workflow

Untuk repo ini, disarankan pakai format branch:

```text
api/<module-name>
```

Sebelum mulai kerja:

```bash
git checkout main
git pull origin main
git checkout -b api/<module-name>
```

Setelah selesai edit:

```bash
git status
git add .
git commit -m "Implement <module-name> module"
git push origin api/<module-name>
```

Ganti `<module-name>` dengan salah satu ini:

- `auth`
- `venues`
- `events`
- `artists`
- `ticket-categories`
- `orders`
- `promotions`
- `tickets`
- `seats`
- `dashboard`

## Rules for Teammates

- Jangan edit module teman lain tanpa diskusi
- Jangan edit `app.ts` kecuali sedang menambah atau menghapus module
- Jangan edit `db/pool.ts` kecuali sedang memperbaiki koneksi database
- Jangan pakai ORM
- Tulis raw SQL hanya di file repository
- Jaga format response endpoint tetap konsisten
- Biarkan error trigger / stored procedure PostgreSQL bubble up ke frontend
- Test endpoint Anda sebelum push
- Pastikan `bun run dev` tetap jalan sebelum push

## Testing Checklist

- `bun install` berhasil
- `bun run dev` berhasil
- `/api/health` berhasil
- `DATABASE_URL` sudah diisi
- `FRONTEND_URL` sudah benar
- Frontend bisa call backend
- Endpoint module yang Anda pegang sudah memberi response
- Error trigger PostgreSQL muncul di frontend

## Troubleshooting

### Problem: Cannot find module "pg"

Fix:

```bash
bun add pg
bun add -d @types/pg
```

### Problem: DATABASE_URL is undefined

Fix:

- Cek file `.env`
- Pastikan `DATABASE_URL` ada dan tidak kosong

### Problem: CORS error from frontend

Fix:

```env
FRONTEND_URL=http://localhost:5173
```

Lalu restart backend.

### Problem: Port 3000 already used

Fix:

- Ganti `PORT` di `.env`
- Atau matikan proses lain yang memakai port `3000`

### Problem: TypeScript error with pg QueryResultRow

Fix:

Gunakan generic constraint seperti ini di `db/pool.ts`:

```ts
import type { QueryResultRow } from "pg";

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
) {
  const result = await pool.query<T>(text, params);
  return result;
}
```

### Problem: Frontend cannot connect to backend

Fix:

Cek `.env` frontend:

```env
VITE_API_URL=http://localhost:3000
```

Setelah itu restart frontend dev server.

## Deployment Preparation

Sebelum deploy:

- Tambahkan env variables di platform deploy
- Backend harus listen ke `0.0.0.0`
- Backend harus memakai `process.env.PORT`
- Test `/api/health` setelah deploy
- Database harus online PostgreSQL
- Jangan commit file `.env`

Command start production:

```bash
bun run start
```

Platform yang bisa dipakai:

- `Koyeb`
- `Railway`
- `Render`
- `Fly.io`

## Final Checklist Before Starting Work

- Git sudah terinstall
- Node.js sudah terinstall untuk frontend
- Bun sudah terinstall untuk backend
- Repo backend sudah di-clone
- Repo frontend sudah di-clone
- `bun install` backend sudah dijalankan
- `npm install` frontend sudah dijalankan
- File `.env` backend sudah dibuat
- File `.env` frontend sudah dibuat jika diperlukan
- `DATABASE_URL` sudah diisi
- `FRONTEND_URL` sudah diisi
- Backend `/api/health` sudah jalan
- Frontend terbuka di `http://localhost:5173`
- Anda sudah tahu module yang menjadi tanggung jawab Anda

## Ringkasan Cara Mulai Cepat

Kalau ingin langsung mulai kerja, urutannya paling aman seperti ini:

1. Install `Git`, `Node.js`, dan `Bun`
2. Clone backend dan frontend
3. Jalankan `bun install` di backend
4. Jalankan `npm install` di frontend
5. Buat `.env` backend dan isi `DATABASE_URL`
6. Isi `.env` frontend dengan `VITE_API_URL=http://localhost:3000`
7. Jalankan frontend dan backend di terminal terpisah
8. Kerjakan module sesuai pembagian tim
9. Tulis SQL hanya di `repository.ts`
10. Pastikan error trigger PostgreSQL tampil ke frontend

README ini fokus untuk backend, tetapi tetap menyertakan catatan integrasi frontend supaya satu tim punya acuan kerja yang sama.
