const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
require('dotenv').config();

const authRoutes    = require('./routes/auth');
const carRoutes     = require('./routes/cars');
const bookingRoutes = require('./routes/bookings');

const app = express();

/* ── Middleware ──────────────────────────────────────────── */
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

/* ── API Routes ──────────────────────────────────────────── */
app.use('/api/auth',     authRoutes);
app.use('/api/cars',     carRoutes);
app.use('/api/bookings', bookingRoutes);

/* ── Health check ────────────────────────────────────────── */
app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', time: new Date() })
);

/* ── Global error handler ────────────────────────────────── */
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

/* ── Connect MongoDB then start ──────────────────────────── */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅  MongoDB connected');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`🚀  Server running → http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('❌  MongoDB error:', err.message);
    process.exit(1);
  });
