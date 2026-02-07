import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Profile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        setForm({
            name: user.name || '',
            email: user.email || '',
            password: ''
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const updateData = {
                name: form.name,
                email: form.email
            };

            if (form.password) {
                updateData.password = form.password;
            }

            await api.put('/users/me', updateData);
            alert('✅ Profile berhasil diupdate! Silakan login kembali.');
            logout();
            navigate('/login');
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Server error';
            alert('❌ Gagal update profile: ' + errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (!confirm('⚠️ PERINGATAN: Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan!')) {
            return;
        }

        if (!confirm('Konfirmasi sekali lagi: Hapus akun permanen?')) {
            return;
        }

        try {
            await api.delete('/users/me');
            alert('✅ Akun berhasil dihapus');
            logout();
            navigate('/');
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Server error';
            alert('❌ Gagal menghapus akun: ' + errorMsg);
        }
    };

    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen pt-12 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-200/40 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-pink-200/40 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-black text-slate-900 mb-2">My Profile</h1>
                    <p className="text-lg text-slate-500">Kelola informasi akun Anda</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8 text-center sticky top-24">
                            <div className="relative inline-block mb-6">
                                <div className="w-32 h-32 mx-auto bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white text-5xl font-black shadow-lg shadow-violet-200">
                                    {user.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-sm"></div>
                            </div>

                            <h2 className="text-2xl font-bold text-slate-800 mb-1">{user.name}</h2>
                            <p className="text-sm text-slate-500 mb-4 font-medium">{user.email}</p>

                            <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide mb-8 ${user.role === 'admin'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-blue-100 text-blue-700'
                                }`}>
                                {user.role === 'admin' ? '👑 Administrator' : '👤 Verified User'}
                            </span>

                            <div className="space-y-3">
                                <button
                                    onClick={() => navigate('/my-messages')}
                                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-semibold"
                                >
                                    <span>📋</span> <span>My Messages</span>
                                </button>
                                {user.role === 'admin' && (
                                    <button
                                        onClick={() => navigate('/admin/dashboard')}
                                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors font-semibold"
                                    >
                                        <span>👑</span> <span>Admin Dashboard</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Edit Form */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-white/50 p-8 sm:p-10">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-bold text-slate-800">Account Information</h3>
                                {!editing && (
                                    <button
                                        onClick={() => setEditing(true)}
                                        className="flex items-center space-x-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 font-semibold text-sm"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                        <span>Edit Profile</span>
                                    </button>
                                )}
                            </div>

                            {!editing ? (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                                            <p className="text-slate-900 text-lg font-semibold mt-1">{user.name}</p>
                                        </div>
                                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                                            <p className="text-slate-900 text-lg font-semibold mt-1">{user.email}</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Role</label>
                                        <p className="text-slate-900 text-lg font-semibold mt-1 capitalize">{user.role}</p>
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
                                        <p className="text-slate-900 text-lg font-semibold mt-1">••••••••</p>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleUpdate} className="space-y-6 animate-fade-in">
                                    <div className="grid grid-cols-1 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                            <input
                                                id="name"
                                                type="text"
                                                className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-violet-100 focus:border-violet-500 transition-all font-medium"
                                                value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                required
                                                disabled={loading}
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                            <input
                                                id="email"
                                                type="email"
                                                className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-violet-100 focus:border-violet-500 transition-all font-medium"
                                                value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                required
                                                disabled={loading}
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="password" className="block text-sm font-bold text-slate-700 mb-2">New Password (Optional)</label>
                                            <input
                                                id="password"
                                                type="password"
                                                className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-violet-100 focus:border-violet-500 transition-all font-medium"
                                                placeholder="Leave blank to keep current password"
                                                value={form.password}
                                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                                disabled={loading}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex space-x-4 pt-4 border-t border-slate-100">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditing(false);
                                                setForm({
                                                    name: user.name || '',
                                                    email: user.email || '',
                                                    password: ''
                                                });
                                            }}
                                            disabled={loading}
                                            className="px-6 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors disabled:opacity-50"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-violet-200 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {loading ? 'Saving Changes...' : 'Save Changes'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>

                        {/* Danger Zone */}
                        <div className="bg-white/80 backdrop-blur rounded-3xl shadow-lg border border-red-100 p-8">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-red-900 mb-1">Danger Zone</h3>
                                    <p className="text-sm text-red-700/80 mb-6">
                                        Menghapus akun akan menghapus semua data Anda secara permanen. Tindakan ini tidak dapat dibatalkan.
                                    </p>
                                    <button
                                        onClick={handleDeleteAccount}
                                        className="px-6 py-2.5 bg-red-50 text-red-600 border border-red-200 rounded-xl hover:bg-red-600 hover:text-white transition-all font-bold text-sm"
                                    >
                                        Delete My Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
