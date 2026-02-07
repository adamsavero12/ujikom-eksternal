# Buku Tamu Digital - Frontend

Frontend aplikasi Buku Tamu Digital yang modern dan responsif, dibangun dengan React + Vite dan Tailwind CSS.

## ✨ Fitur Utama

### 🌐 Public Features
- **Guestbook Form**: Tamu dapat mengirim pesan tanpa perlu login
- **Auto-fill untuk User Login**: Jika user sudah login, nama dan email otomatis terisi
- **Complete Form Fields**: Nama, Email Pengirim, Email Penerima, Telepon, Instansi, dan Pesan
- **Real-time Validation**: Validasi form dengan feedback langsung
- **Success Notifications**: Notifikasi sukses setelah mengirim pesan

### 🔐 Authentication
- **Login & Register**: Sistem autentikasi lengkap dengan JWT
- **Role-Based Access Control (RBAC)**: Admin dan User memiliki akses berbeda
- **Auto Redirect**: Redirect otomatis berdasarkan role setelah login
- **Protected Routes**: Route admin hanya bisa diakses oleh admin

### 👑 Admin Dashboard
- **Real-time Statistics**: Total, Pending, Approved, dan Rejected messages
- **Recent Messages**: 5 pesan terbaru di dashboard
- **Quick Actions**: Link cepat ke Messages, Users, dan Guestbook Form

### 💬 Message Management
- **Filter by Status**: All, Pending, Approved, Rejected
- **Approve/Reject Actions**: Tombol approve/reject untuk pending messages
- **Delete Messages**: Hapus pesan yang tidak diinginkan
- **Detail Modal**: Lihat detail lengkap setiap pesan
- **Complete Information**: Nama, Email, Telepon, Instansi, Pesan, Tanggal

### 👥 User Management
- **User List**: Daftar semua user dengan avatar
- **Role Badges**: Badge untuk membedakan Admin dan User
- **Statistics**: Jumlah Admin dan Regular Users
- **User Information**: ID, Name, Email, Role, Created Date

## 🎨 Design Features

- **Modern UI**: Desain modern dengan gradient dan shadow effects
- **Responsive**: Tampilan optimal di desktop, tablet, dan mobile
- **Loading States**: Spinner loading untuk semua async operations
- **Error Handling**: Error messages yang user-friendly
- **Smooth Animations**: Transisi dan animasi yang smooth
- **Consistent Color Scheme**: Blue/Indigo untuk primary, Purple untuk admin, Green untuk success

## 🚀 Tech Stack

- **React 18**: Library UI modern
- **Vite**: Build tool yang cepat
- **React Router**: Routing dan navigation
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **Context API**: State management untuk authentication

## 📁 Struktur Folder

```
frontend/
├── src/
│   ├── api/
│   │   └── axios.js              # Axios instance dengan interceptor
│   ├── components/
│   │   ├── AdminLayout.jsx       # Layout untuk admin pages
│   │   ├── Footer.jsx            # Footer component
│   │   ├── Navbar.jsx            # Navigation bar dengan RBAC
│   │   └── ProtectedRoute.jsx    # Route protection
│   ├── context/
│   │   └── AuthContext.jsx       # Authentication context
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── Dashboard.jsx     # Admin dashboard
│   │   │   ├── Messages.jsx      # Message management
│   │   │   └── Users.jsx         # User management
│   │   ├── Guestbook.jsx         # Public guestbook form
│   │   ├── Login.jsx             # Login page
│   │   └── Register.jsx          # Register page
│   ├── routes/
│   │   └── AdminRoute.jsx        # Admin route protection
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🔧 Setup & Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API URL:
Edit `src/api/axios.js` dan sesuaikan `baseURL` dengan backend URL Anda:
```javascript
baseURL: 'http://localhost:3000/api'
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🎯 API Integration

Frontend terintegrasi dengan backend melalui endpoints berikut:

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user

### Guestbook
- `POST /api/guestbook` - Kirim pesan (public/authenticated)
- `GET /api/guestbook` - Get user's messages (authenticated)
- `GET /api/guestbook/status` - Get all messages with status (admin)
- `GET /api/guestbook/:id` - Get message by ID (authenticated)
- `PATCH /api/guestbook/:id/status` - Update message status (admin)
- `DELETE /api/guestbook/:id` - Delete message (admin/owner)

### Users
- `GET /api/users/me` - Get current user profile
- `GET /api/users` - Get all users (admin)

## 🎨 Color Palette

- **Primary**: Blue (#2563EB) - Indigo (#4F46E5)
- **Admin**: Purple (#9333EA)
- **Success**: Green (#16A34A)
- **Warning**: Yellow (#EAB308)
- **Danger**: Red (#DC2626)
- **Gray Scale**: Gray 50-900

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Security Features

- **JWT Token Storage**: Token disimpan di localStorage
- **Axios Interceptor**: Otomatis menambahkan Authorization header
- **Protected Routes**: Route protection dengan AdminRoute component
- **Auto Logout**: Logout otomatis jika token invalid

## 🎭 User Roles

### Guest (Tidak Login)
- ✅ Akses Guestbook Form
- ✅ Kirim pesan
- ❌ Tidak bisa lihat dashboard

### User (Login)
- ✅ Semua akses Guest
- ✅ Auto-fill form dengan data user
- ✅ Lihat pesan sendiri
- ❌ Tidak bisa akses admin panel

### Admin
- ✅ Semua akses User
- ✅ Akses admin dashboard
- ✅ Lihat semua pesan
- ✅ Approve/Reject pesan
- ✅ Delete pesan
- ✅ Lihat semua users

## 🐛 Troubleshooting

### CORS Error
Pastikan backend sudah enable CORS:
```javascript
app.use(cors())
```

### Token Not Working
Clear localStorage dan login ulang:
```javascript
localStorage.clear()
```

### API Connection Failed
Cek apakah backend sudah running dan URL sudah benar di `src/api/axios.js`

## 📝 Notes

- Aplikasi ini menggunakan **Tailwind CSS** untuk styling
- **AuthContext** mengelola state authentication global
- **React Router v6** untuk routing
- Semua form menggunakan **controlled components**
- Loading states ada di semua async operations
- Error handling dengan try-catch dan user-friendly messages

## 🎉 Features Highlights

✨ **Modern Design** - UI yang cantik dan modern
🚀 **Fast Performance** - Built with Vite untuk performa optimal
📱 **Fully Responsive** - Tampil sempurna di semua device
🔐 **Secure** - JWT authentication dengan RBAC
💪 **Complete CRUD** - Full Create, Read, Update, Delete operations
🎨 **Tailwind CSS** - Utility-first CSS framework
⚡ **Real-time Updates** - Data selalu up-to-date

---

**Developed with ❤️ using React + Vite + Tailwind CSS**
