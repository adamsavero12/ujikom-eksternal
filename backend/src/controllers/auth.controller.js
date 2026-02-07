import db from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


//REGISTER (gunakan name, email, dan password di postman)
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  // validasi sederhana
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Data wajib diisi' });
  }

  // cek email sudah terdaftar
  const [existing] = await db.query(
    'SELECT id FROM users WHERE email = ?',
    [email]
  );

  if (existing.length > 0) {
    return res.status(409).json({ message: 'Email sudah terdaftar' });
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // insert user (default role = user)
  await db.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, hashedPassword, 'user']
  );

  res.status(201).json({
    message: 'Register berhasil, silakan login'
  });
};


//LOGIN (gunakan email dan password TIDAK PERLU NAME yang sudah di registrasi, di postman)
export const login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );

  if (rows.length === 0) {
    return res.status(401).json({ message: 'Email tidak ditemukan' });
  }

  const user = rows[0];

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.status(401).json({ message: 'Password salah' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  res.json({
    message: 'Login berhasil',
    token,
    role: user.role
  });
};
