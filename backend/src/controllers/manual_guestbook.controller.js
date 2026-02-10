import db from '../config/db.js';
import dotenv from 'dotenv';
dotenv.config();

// GET all messages
export const getManualGuestbook = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM manual_guestbook ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil data dari database' });
    }
};

//GET message by id
export const getManualGuestbookById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM manual_guestbook WHERE id = ?', [id]);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil data dari database' });
    }
};

// CREATE new message
export const createManualGuestbook = async (req, res) => {
    const { name, sender_email, target_email, institution, phone, message } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO manual_guestbook (name, sender_email, target_email, institution, phone, message) VALUES (?, ?, ?, ?, ?, ?)',
            [name, sender_email, target_email, institution || null, phone || null, message]
        );
        res.status(201).json({ message: 'Data berhasil ditambahkan', id: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal menyimpan data ke database' });
    }
};

// UPDATE message
export const updateManualGuestbook = async (req, res) => {
    const { id } = req.params;
    const { name, sender_email, target_email, institution, phone, message } = req.body;
    try {
        await db.query(
            'UPDATE manual_guestbook SET name = ?, sender_email = ?, target_email = ?, institution = ?, phone = ?, message = ? WHERE id = ?',
            [name, sender_email, target_email, institution || null, phone || null, message, id]
        );
        res.json({ message: 'Data berhasil diperbarui' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal memperbarui data' });
    }
};

// DELETE message
export const deleteManualGuestbook = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM manual_guestbook WHERE id = ?', [id]);
        res.json({ message: 'Data berhasil dihapus' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal menghapus data' });
    }
};