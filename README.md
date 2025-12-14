### 🌐 P10-Oauth2-API-Key Web Service Engineering – 230104040213
API Manajemen Produk dengan keamanan berlapis menggunakan API Key dan OAuth 2.0 (JWT) sesuai Modul Praktikum 10 WSE.

---

##  👨‍🏫 Dosen Pembimbing
[![GitHub - Muhayat Lab](https://img.shields.io/badge/GitHub-Muhayat--Lab-181717?logo=github&style=for-the-badge)](https://github.com/muhayat-lab)

##  👨‍💻 Developer
[![GitHub - Zharvian](https://img.shields.io/badge/GitHub-Zharvians-007ACC?logo=github&style=for-the-badge)](https://github.com/Zharvians)

**Nama:** Muhammad Ade Ramadhani  
**NPM:** 230104040213  
**Kelas:** TI23A  

---

## 🧠 Deskripsi Proyek
Proyek ini merupakan implementasi Simulasi Keamanan API pada mata kuliah Web Service Engineering – Praktikum 10.
API dibangun untuk Manajemen Produk dengan dua level akses:
1. **Akses Publik (API Key)**
   Digunakan untuk read-only access (melihat daftar produk).
2. **Akses Privat (OAuth 2.0 / JWT)**
   Digunakan untuk operasi sensitif (Create, Update, Delete) dengan otorisasi berbasis peran (admin).

Fitur utama:
  1. API Key validation (public access)
  2. JWT Authentication (OAuth 2.0 simulation)
  3. Role-based authorization (admin & user)
  4. Middleware berlapis (API Key & Token)
  5. MongoDB Atlas (products, users, api_keys)
  6. Password hashing (bcrypt)
  7. Struktur modular (routes, controllers, middleware, utils)

---

## 🚀 Cara Menjalankan Proyek
```bash
git clone https://github.com/Zharvians/p10-oauth2-api-key-230104040213.git
cd p10-oauth2-api-key-230104040213
npm install
```
---
```bash
# Buat file environment
cat <<EOF > .env
PORT=3000
MONGODB_URI=mongodb+srv://<USER>:<PASSWORD>@cluster0.xxxxx.mongodb.net/p10_simulator_db?retryWrites=true&w=majority
JWT_SECRET=rahasia-super-aman-simulasi-jwt
EOF
```
---
```bash
Jalankan server
node server.js

# Akses:
# http://localhost:3000
```
---

## 🌐 Endpoint API
```bash
# 🔑 Akses Publik (API Key)
GET /api/v1/products/public


# 🔒 Otentikasi (Token Grant)
POST /api/v1/auth/token


# 🔐 Akses Privat (JWT)
POST /api/v1/products/private
PUT /api/v1/products/private/:id
DELETE /api/v1/products/private/:id
```
---

## 🔑 Mekanisme Keamanan

API Key (Public)
```bash
1. Header wajib:

x-api-key: PRACTICUM_API_KEY_A_1234567890

2. Digunakan untuk endpoint read-only
3. Validasi dilakukan melalui middleware validateApiKey

```
JWT (OAuth 2.0 Simulation)
```bash
1. Login menghasilkan Access Token (Bearer)
2. Token diverifikasi menggunakan JWT_SECRET
3. Payload berisi user_id dan role
```
---

## 📦 Contoh Response Login
```bash

{
"access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
"token_type": "Bearer"
}

```
---

## 📂 Struktur Folder

```bash

p10-oauth2-api-key-230104040213
├── server.js
├── package.json
├── .env
├── README.md
├── models
│ ├── Product.js
│ ├── ApiKey.js
│ └── User.js
├── controllers
│ ├── productController.js
│ └── authController.js
├── routes
│ ├── productRoutes.js
│ └── authRoutes.js
├── middleware
│ ├── validateApiKey.js
│ └── validateToken.js
├── utils
│ ├── generateToken.js
│ └── passwordUtils.js
└── seeders
└── seed.js

```
---

## 🧪 Contoh CURL Request
```bash
# Public (API Key)
curl -H "x-api-key: PRACTICUM_API_KEY_A_1234567890" \
http://localhost:3000/api/v1/products/public

# Login (JWT)
curl -X POST http://localhost:3000/api/v1/auth/token \
-H "Content-Type: application/json" \
-d '{"username":"admin","password":"password123"}'

# Private (JWT)
curl -X POST http://localhost:3000/api/v1/products/private \
-H "Authorization: Bearer <TOKEN>" \
-H "Content-Type: application/json" \
-d '{"name":"Produk X","price":10000}'
```
---

## 🛡 Middleware Summary

```bash

✔ API Key Validation Middleware
✔ JWT Validation Middleware
✔ Role-Based Authorization (Admin)
✔ Password Hashing (bcrypt)
✔ Modular Express Architecture

```
---

## 📜 Lisensi
```bash
Proyek ini dibuat untuk keperluan akademik
Mata Kuliah Web Service Engineering
Praktikum 10 – Simulasi API Key & OAuth 2.0 (JWT)


Dilarang memperjualbelikan atau mendistribusikan ulang tanpa izin.
© 2025 — 230104040213. Semua hak dilindungi.
```
---




