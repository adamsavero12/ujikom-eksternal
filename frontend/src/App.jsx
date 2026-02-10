import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Guestbook from './pages/Guestbook';
import MyMessages from './pages/MyMessages';
import Profile from './pages/Profile';
import ApprovalPage from './pages/ApprovalPage';
import About from './pages/About';
import List from './pages/List';

import AdminLayout from './components/AdminLayout';
import AdminRoute from './routes/AdminRoute';
import GuestRoute from './routes/GuestRoute';
import PrivateRoute from './routes/PrivateRoute';
import Dashboard from './pages/admin/Dashboard';
import Messages from './pages/admin/Messages';
import Users from './pages/admin/Users';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow pt-20">
        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<Guestbook />} />
          <Route path="/about" element={<About />} />
          <Route path="/list" element={<List />} />

          {/* GUEST ONLY (Redirect if logged in) */}
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* APPROVAL LINKS (Public - from email) */}
          <Route path="/api/guestbook/approve/:token" element={<ApprovalPage />} />
          <Route path="/api/guestbook/reject/:token" element={<ApprovalPage />} />
          <Route path="/approve/:token" element={<ApprovalPage />} />
          <Route path="/reject/:token" element={<ApprovalPage />} />

          {/* USER PROTECTED */}
          <Route element={<PrivateRoute />}>
            <Route path="/my-messages" element={<MyMessages />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* ADMIN ONLY*/}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="messages" element={<Messages />} />
              <Route path="users" element={<Users />} />
            </Route>
          </Route>

          {/* FALLBACK */}
          <Route path="*" element={<div className="p-6">404 Not Found</div>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

