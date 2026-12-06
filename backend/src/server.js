import 'dotenv/config';
import fs from 'fs';
import express from 'express';
import cors from 'cors';
import routes from './routes.js';

fs.mkdirSync('uploads', { recursive: true });

const app = express();
app.use(cors());
app.use(express.json());
// Bukti pembayaran tidak lagi dibuka publik; lihat rute /api/bukti/:file di routes.js
app.use('/api', routes);

app.use((req, res) => res.status(404).json({ message: 'Rute tidak ditemukan' }));

// Penanganan error terpusat
app.use((err, req, res, next) => {
  if (err.status) return res.status(err.status).json({ message: err.message });
  const petaError = {
    '23505': [409, 'Data sudah ada (duplikat)'],
    '23503': [409, 'Data masih dipakai oleh data lain'],
    '23514': [400, 'Nilai data tidak valid'],
    '22P02': [400, 'Format data tidak valid'],
  };
  if (petaError[err.code]) return res.status(petaError[err.code][0]).json({ message: petaError[err.code][1] });
  console.error(err);
  res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API Ngekos Yuk berjalan di http://localhost:${port}/api`));
