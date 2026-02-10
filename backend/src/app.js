import express from 'express';
import cors from 'cors';
import db from './config/db.js';
import authRoutes from './routes/auth.routes.js'
import guestbookRoutes from './routes/guestbook.routes.js';
import userRoutes from './routes/user.routes.js';
import manualGuestbookRoutes from './routes/manual_guestbook.router.js';

const app = express()

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  if (req.method === 'GET') {
    console.log(`${req.method} ${req.url}`);
  } else {
    console.log(`${req.method} ${req.url}`, req.body);
  }
  next();
});

app.use('/api/auth', authRoutes)
app.use('/api/guestbook', guestbookRoutes);
app.use('/api/users', userRoutes);
app.use('/api/manual-guestbook', manualGuestbookRoutes);

app.get('/', (req, res) => {
  res.send('Backend Buku Tamu Digital berjalannnn 🚀')
})

app.get('/test-db-columns', async (req, res) => {
  try {
    const [rows] = await db.query('DESCRIBE users');
    res.json({ success: true, columns: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default app;


