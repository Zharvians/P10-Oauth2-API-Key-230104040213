// seeders/seed.js

// Memuat variabel lingkungan dari .env
require('dotenv').config();

const mongoose = require('mongoose');

// Import semua model yang dibutuhkan
const User = require('../models/User');
const ApiKey = require('../models/ApiKey');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI;

// === Data Inisialisasi ===

const products = [
  {
    name: 'Laptop Gaming Pro',
    price: 15000000,
    stock: 10,
    description: 'Laptop performa tinggi.'
  },
  {
    name: 'Monitor 4K Ultra',
    price: 3500000,
    stock: 5,
    description: 'Monitor dengan resolusi tinggi.'
  },
  {
    name: 'Keyboard Mekanik',
    price: 1500000,
    stock: 25,
    description: 'Keyboard mekanik berkualitas.'
  },
  {
    name: 'Mouse Wireless Ergonomis',
    price: 500000,
    stock: 30,
    description: 'Mouse nyaman untuk pemakaian lama.'
  }
];

const users = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'userbiasa', password: 'userpass', role: 'user' }
];

const apiKeys = [
  { key: 'PRACTICUM_API_KEY_1234567890', owner: 'Public App Client A', status: 'active' },
  { key: 'PUBLIC_WEB_ONLY_KEY_ABCDEF', owner: 'Public App Client B', status: 'active' }
];

// === Fungsi Seeder Utama ===
const seed = async () => {
  try {
    // 1. Koneksi ke Database
    await mongoose.connect(MONGODB_URI);
    console.log('===> Koneksi MongoDB berhasil ...');

    // 2. Hapus data lama
    await Product.deleteMany();
    await User.deleteMany();
    await ApiKey.deleteMany();
    console.log('===> Data lama (Products, Users, API Keys) berhasil dihapus ...');

    // 3. Masukkan Data Produk
    await Product.insertMany(products);
    console.log(`===> ${products.length} produk berhasil dimasukkan.`);

    // 4. Masukkan Data User (memastikan hashing terjadi menggunakan save())
    for (const userData of users) {
      const user = new User(userData);
      await user.save(); // PENTING: save() akan memicu hook pre('save')
    }
    console.log(`===> ${users.length} user berhasil dimasukkan (password telah di-hash).`);

    // 5. Masukkan Data API Key
    await ApiKey.insertMany(apiKeys);
    console.log(`===> ${apiKeys.length} API key berhasil dimasukkan.`);

    console.log('===> Proses seeding database berhasil! Semua data siap digunakan.');
  } catch (error) {
    console.error('❌ Gagal dalam proses seeding:', error.message);
    console.error('Periksa URI DB, env, atau masalah di hook user model (text is not a function).');
  } finally {
    // Tutup koneksi
    await mongoose.connection.close();
  }
};

seed();
