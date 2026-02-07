import db from '../config/db.js';
import bcrypt from 'bcryptjs';

// =============================
// GET PROFILE (USER SENDIRI)
// =============================
export const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await db.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// =============================
// UPDATE PROFILE (USER SENDIRI)
// =============================
export const updateMyProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email, password } = req.body;

    if (!name || !email) return res.status(400).json({ message: 'Name and email required' });

    //BISA DITAMBAHIN YANG LAIN, CUMA SEKARANG NAME AJA DULU
    let query = 'UPDATE users SET name = ?';
    const values = [name];

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      query += ', password = ?';
      values.push(hashed);
    }

    query += ' WHERE id = ?';
    values.push(userId);

    await db.query(query, values);

    res.json({ message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// =============================
// DELETE ACCOUNT (USER SENDIRI)
// =============================
export const deleteMyAccount = async (req, res) => {
  try {
    const userId = req.user.id;

    await db.query('DELETE FROM users WHERE id = ?', [userId]);

    res.json({ message: 'Account deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// =============================
// ADMIN: GET ALL USERS
// =============================
export const getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, email, role, created_at FROM users'
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};


// =============================
// ADMIN: GET SINGLE USER
// =============================
export const getUserByAdmin = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    const [rows] = await db.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// =============================
// ADMIN: UPDATE USER
// =============================
export const updateUserByAdmin = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const { name, email, password, role } = req.body;

    if (!name || !role) return res.status(400).json({ message: 'Name and role are required' });

    let query = 'UPDATE users SET name = ?, role = ?';
    const values = [name, role];

    if (email) {
      query += ', email = ?';
      values.push(email);
    }

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      query += ', password = ?';
      values.push(hashed);
    }

    query += ' WHERE id = ?';
    values.push(userId);

    await db.query(query, values);

    res.json({ message: 'User updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// =============================
// ADMIN: DELETE USER
// =============================
export const deleteUserByAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query('DELETE FROM users WHERE id = ?', [id]);

    res.json({ message: 'User deleted by admin' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
