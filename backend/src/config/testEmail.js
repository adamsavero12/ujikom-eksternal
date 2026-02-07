import { transporter } from './mailer.js';

async function testEmail() {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,  // kirim ke email sendiri dulu
      subject: 'Test Email',
      text: 'Jika email masuk, App Password berhasil'
    });

    console.log('Email berhasil dikirim! Cek inbox.');
  } catch (err) {
    console.error('Gagal kirim email:', err.message);
  }
}

testEmail();
