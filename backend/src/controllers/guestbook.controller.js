import db from '../config/db.js';
// import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';
import { transporter } from '../config/mailer.js'
import dotenv from 'dotenv';
dotenv.config();

//POST MESSAGES ALL INCLUDE TAMU
export const createMessage = async (req, res) => {
    try {
        let {
            name,
            sender_email,
            target_email,
            phone,
            institution,
            message
        } = req.body;

        // kalau user login -> ada req.user
        // kalau guest -> null

        // const userId = req.user ? req.user.id : null;

        let userId = null;

        // ===============================
        // 🔐 AUTO ISI JIKA USER LOGIN
        // ===============================

        if (req.user) {
            userId = req.user.id;

            const [users] = await db.query(
                'SELECT name, email FROM users WHERE id = ?', [userId]
            );

            if (users.length === 0) {
                return res.status(401).json({ message: 'User tidak valid' });
            }

            name = users[0].name;
            sender_email = users[0].email;
        }


        // validasi minimal (nanti aja)
        // if (!name || !sender_email || !target_email || !message) {
        //   return res.status(400).json({
        //     message: 'Field wajib belum lengkap'
        //   });
        // }



        // generate approval token
        const approvalToken = crypto.randomBytes(32).toString('hex');
        // expired 30 hari
        const expiredAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);


        //insert database
        await db.query(
            `INSERT INTO guestbook_messages
      (user_id, name, sender_email, target_email, phone, institution, message, approval_token, token_expired_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
            userId,
            name,
            sender_email,
            target_email,
            phone || null,
            institution || null,
            message,
            approvalToken,
            expiredAt
        ]
        );

        // ===== KIRIM EMAIL APPROVAL =====
        const approvalLink = `${process.env.FRONTEND_URL}/api/guestbook/approve/${approvalToken}`;
        const rejectLink = `${process.env.FRONTEND_URL}/api/guestbook/reject/${approvalToken}`

        try {
            await transporter.sendMail({
                from: `"Buku Tamu Digital" <${process.env.EMAIL_USER}>`,
                to: target_email,
                replyTo: sender_email,
                subject: 'Approval Buku Tamu Digital',
                html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 20px; border-radius: 16px;">
            <div style="background-color: #ffffff; padding: 40px; border-radius: 12px; shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                <div style="text-align: center; margin-bottom: 30px;">
                    <div style="display: inline-block; padding: 12px; background-color: #eef2ff; border-radius: 12px; margin-bottom: 16px;">
                        <span style="font-size: 32px;">📬</span>
                    </div>
                    <h1 style="color: #1e293b; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.025em;">Approval Buku Tamu</h1>
                    <p style="color: #64748b; margin-top: 8px; font-size: 16px;">Seseorang ingin menyampaikan pesan kepada Anda.</p>
                </div>

                <div style="background-color: #f1f5f9; padding: 24px; border-radius: 12px; margin-bottom: 30px;">
                    <h2 style="color: #475569; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 16px 0; font-weight: 700;">Detail Pengirim</h2>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 140px;">Nama Pengirim</td>
                            <td style="padding: 8px 0; color: #1e293b; font-size: 14px; font-weight: 600;">: ${name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Email</td>
                            <td style="padding: 8px 0; color: #1e293b; font-size: 14px; font-weight: 600;">: ${sender_email}</td>
                        </tr>
                        ${phone ? `
                        <tr>
                            <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Nomor Telepon</td>
                            <td style="padding: 8px 0; color: #1e293b; font-size: 14px; font-weight: 600;">: ${phone}</td>
                        </tr>` : ''}
                        ${institution ? `
                        <tr>
                            <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Instansi</td>
                            <td style="padding: 8px 0; color: #1e293b; font-size: 14px; font-weight: 600;">: ${institution}</td>
                        </tr>` : ''}
                    </table>
                </div>

                <div style="margin-bottom: 35px;">
                    <h2 style="color: #475569; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 12px 0; font-weight: 700;">Isi Pesan</h2>
                    <div style="background-color: #ffffff; border: 2px solid #f1f5f9; padding: 20px; border-radius: 12px; color: #334155; font-size: 15px; line-height: 1.6; font-style: italic;">
                        "${message}"
                    </div>
                </div>

                <div style="text-align: center; margin-bottom: 20px;">
                    <p style="color: #64748b; font-size: 14px; margin-bottom: 20px;">Apakah Anda ingin menyetujui pesan ini?</p>
                    <div style="display: flex; justify-content: center; gap: 15px;">
                        <a href="${approvalLink}" style="display: inline-block; background-color: #4f46e5; color: #ffffff; padding: 14px 28px; border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 14px; transition: all 0.3s ease; box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.2);">✅ Setujui Pesan</a>
                        &nbsp;&nbsp;
                        <a href="${rejectLink}" style="display: inline-block; background-color: #ffffff; color: #ef4444; padding: 14px 28px; border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 14px; border: 2px solid #fee2e2;">❌ Tolak Pesan</a>
                    </div>
                </div>

                <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 30px 0;">

                <div style="text-align: center;">
                    <p style="color: #94a3b8; font-size: 12px; margin: 0;">Pesan ini bersifat rahasia dan dikirim melalui sistem Buku Tamu Digital.</p>
                    <p style="color: #94a3b8; font-size: 12px; margin: 0;">Balas pesan ini jika Anda tidak bisa mengakses tautan approval.</p>
                    <p style="color: #cbd5e1; font-size: 11px; margin-top: 5px;">Tautan approval berlaku hingga ${expiredAt.toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB.</p>
                </div>
            </div>
        </div>
       `
            });

            console.log(`Email approval terkirim ke ${target_email}`);
        } catch (err) {
            console.error('Gagal kirim email:', err.message);
            // fallback: tetap insert DB meski email gagal
        }

        res.status(201).json({
            message: 'Pesan buku tamu berhasil dikirim',
            status: 'pending'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//GET MESSAGES
export const getMessages = async (req, res) => {
    try {
        let query = '';
        let params = [];

        // admin → lihat semua
        if (req.user.role === 'admin') {
            query = `
        SELECT gm.*, u.name AS user_name
        FROM guestbook_messages gm
        LEFT JOIN users u ON gm.user_id = u.id
        ORDER BY gm.created_at DESC
      `;
        }
        // user → lihat milik sendiri
        else {
            query = `
        SELECT *
        FROM guestbook_messages
        WHERE user_id = ?
        ORDER BY created_at DESC
      `;
            params = [req.user.id];
        }

        const [rows] = await db.query(query, params);

        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//DELETE MESSAGES
export const deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;

        // cek data pesan
        const [rows] = await db.query(
            'SELECT * FROM guestbook_messages WHERE id = ?', [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Pesan tidak ditemukan' });
        }

        const message = rows[0];

        // admin boleh hapus semua
        // user hanya boleh hapus miliknya
        if (req.user.role !== 'admin' && message.user_id !== req.user.id) {
            return res.status(403).json({ message: 'Tidak punya akses' });
        }

        await db.query(
            'DELETE FROM guestbook_messages WHERE id = ?', [id]
        );

        res.json({ message: 'Pesan berhasil dihapus' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


// UPDATE STATUS APPROVED/REJECTED BY ADMIN ONLY
export const updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Status tidak valid' });
        }

        await db.query(
            'UPDATE guestbook_messages SET status = ? WHERE id = ?', [status, id]
        );

        res.json({ message: 'Status berhasil diupdate' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//GET MESSAGES BY ID
export const getMessageById = async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.query(
            'SELECT * FROM guestbook_messages WHERE id = ?', [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Pesan tidak ditemukan' });
        }

        const message = rows[0];

        // admin bebas
        if (req.user.role === 'admin') {
            return res.json(message);
        }

        // user hanya boleh lihat miliknya
        if (message.user_id !== req.user.id) {
            return res.status(403).json({ message: 'Tidak ada akses' });
        }

        res.json(message);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//GET ALL STATUS
export const getAllMessagesWithStatus = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT 
         gm.id,
         gm.name,
         gm.sender_email,
         gm.target_email,
         gm.message,
         gm.status,
         gm.created_at,
         u.name AS user_name
       FROM guestbook_messages gm
       LEFT JOIN users u ON gm.user_id = u.id
       ORDER BY gm.created_at DESC`
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//GET ALL STATUS by STATUS
export const getMessagesByStatus = async (req, res) => {
    try {
        const { status } = req.params;

        if (!['pending', 'approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Status tidak valid' });
        }

        const [rows] = await db.query(
            `SELECT gm.*, u.name AS user_name
       FROM guestbook_messages gm
       LEFT JOIN users u ON gm.user_id = u.id
       WHERE gm.status = ?
       ORDER BY gm.created_at DESC`, [status]
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//GET STATUS BY ID
export const getStatusById = async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.query(
            'SELECT id, status FROM guestbook_messages WHERE id = ?', [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Pesan tidak ditemukan' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//APPROVED MESSAGE
export const approveMessage = async (req, res) => {
    const { token } = req.params;

    try {
        const [rows] = await db.query(
            `SELECT * FROM guestbook_messages WHERE approval_token = ?`, [token]
        );

        if (!rows.length) return res.status(404).json({ message: 'Token tidak valid' });

        const message = rows[0];
        const now = new Date();

        if (now > new Date(message.token_expired_at)) {
            return res.status(400).json({ message: 'Token sudah expired' });
        }

        if (message.status !== 'pending') {
            return res.status(400).json({ message: `Pesan sudah ${message.status}` });
        }

        // update status menjadi approved & hapus token
        await db.query(
            `UPDATE guestbook_messages 
       SET status = 'approved', approval_token = NULL, token_expired_at = NULL 
       WHERE id = ?`, [message.id]
        );

        res.json({ message: 'Pesan berhasil di-approve ✅', id: message.id, name: message.name });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


//REJECTED MESSAGE
export const rejectMessage = async (req, res) => {
    const { token } = req.params;

    try {
        const [rows] = await db.query(
            `SELECT * FROM guestbook_messages WHERE approval_token = ?`, [token]
        );

        if (!rows.length) return res.status(404).json({ message: 'Token tidak valid' });

        const message = rows[0];
        const now = new Date();

        if (now > new Date(message.token_expired_at)) {
            return res.status(400).json({ message: 'Token sudah expired' });
        }

        if (message.status !== 'pending') {
            return res.status(400).json({ message: `Pesan sudah ${message.status} diproses` });
        }

        // update status menjadi rejected & hapus token
        await db.query(
            `UPDATE guestbook_messages 
       SET status = 'rejected', approval_token = NULL, token_expired_at = NULL 
       WHERE id = ?`, [message.id]
        );

        res.json({ message: 'Pesan berhasil ditolak ❌', id: message.id, name: message.name });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};



//
//BARU
//














//CREATE MESSAGE
// export const createMessage = async (req, res) => {
//   try {
//     const {
//       name,
//       sender_email,
//       target_email,
//       phone,
//       institution,
//       message
//     } = req.body;

//     // kalau login → ada user_id, kalau guest → null
//     const user_id = req.user ? req.user.id : null;

//     // generate approval token
//     const approvalToken = uuidv4();

//     // expired 30 hari
//     const expiredAt = new Date();
//     expiredAt.setDate(expiredAt.getDate() + 30);

//     await db.query(
//        `INSERT INTO guestbook_messages
//       (user_id, name, sender_email, target_email, phone, institution, message, approval_token, token_expired_at)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         user_id,
//         name,
//         sender_email,
//         target_email,
//         phone,
//         institution,
//         message,
//         approvalToken,
//         expiredAt
//       ]
//     );

//     res.status(201).json({
//       message: 'Pesan berhasil dikirim',
//       status: 'pending'
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Gagal mengirim pesan' });
//   }
// };

// // READ Buku Tamu — untuk user login (lihat miliknya)
// export const getMyMessages = async (req, res) => {
//   try {
//     const user_id = req.user.id;

//     const [rows] = await db.query(
//       'SELECT * FROM guestbook_messages WHERE user_id = ? ORDER BY created_at DESC',
//       [user_id]
//     );

//     res.json(rows);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Terjadi kesalahan server' });
//   }
// };

// // READ Buku Tamu — untuk admin (lihat semua)
// export const getAllMessages = async (req, res) => {
//   try {
//     const [rows] = await db.query(
//       'SELECT * FROM guestbook_messages ORDER BY created_at DESC'
//     );

//     res.json(rows);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Terjadi kesalahan server' });
//   }
// };

// VERIFY TOKEN ONLY (WITHOUT ACTION)
export const verifyApprovalToken = async (req, res) => {
    const { token } = req.params;

    try {
        const [rows] = await db.query(
            `SELECT gm.*, (gm.token_expired_at < NOW()) as is_expired 
             FROM guestbook_messages gm 
             WHERE gm.approval_token = ?`, [token]
        );

        if (!rows.length) {
            return res.status(404).json({ message: 'Token tidak valid' });
        }

        const message = rows[0];

        if (message.is_expired) {
            return res.status(400).json({ message: 'Token sudah expired' });
        }

        if (message.status !== 'pending') {
            return res.status(400).json({ message: `Pesan sudah ${message.status}` });
        }

        res.json({
            valid: true,
            id: message.id,
            name: message.name,
            message: message.message,
            status: message.status
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// GET PUBLIC STATS
export const getPublicStats = async (req, res) => {
    try {
        const [totalRows] = await db.query('SELECT COUNT(*) as total FROM guestbook_messages WHERE status = "approved"');
        const [todayRows] = await db.query('SELECT COUNT(*) as total FROM guestbook_messages WHERE DATE(created_at) = CURDATE()');

        res.json({
            total_approved: totalRows[0].total,
            today_messages: todayRows[0].total
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


