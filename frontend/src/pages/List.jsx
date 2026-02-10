import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function List() {
    const [messages, setMessages] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMessage, setEditingMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        sender_email: '',
        target_email: '',
        institution: '',
        phone: '',
        message: ''
    });

    // Fetch data from API on mount
    const fetchMessages = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/manual-guestbook');
            setMessages(response.data);
        } catch (err) {
            console.error('Gagal mengambil data:', err);
            alert('Gagal mengambil data dari server. Pastikan tabel database sudah dibuat.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const openModal = (message = null) => {
        if (message) {
            setEditingMessage(message);
            setFormData({ ...message });
        } else {
            setEditingMessage(null);
            setFormData({
                name: '',
                sender_email: '',
                target_email: '',
                institution: '',
                phone: '',
                message: ''
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingMessage(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingMessage) {
                // Update via API (PUT or PATCH)
                await api.put(`/manual-guestbook/${editingMessage.id}`, formData);
            } else {
                // Create via API
                await api.post('/manual-guestbook', formData);
            }
            fetchMessages(); // Refresh data
            closeModal();
        } catch (err) {
            console.error('Gagal menyimpan data:', err);
            alert('Gagal menyimpan data ke database.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Yakin ingin menghapus data ini?')) {
            try {
                await api.delete(`/manual-guestbook/${id}`);
                fetchMessages(); // Refresh data
            } catch (err) {
                console.error('Gagal menghapus data:', err);
                alert('Gagal menghapus data.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Ornaments */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-purple-100 rounded-full blur-3xl opacity-50"></div>
            </div>

            <div className="max-w-7xl mx-auto space-y-12">
                {/* Hero Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight leading-tight">
                            List Guestbook
                        </h1>
                        <p className="text-lg text-slate-500 max-w-2xl leading-relaxed">
                            Halaman ini berisi tentang siapa saja guestbook yang diisi secara manual dan bersifat publik.
                        </p>
                    </div>
                    <button
                        onClick={() => openModal()}
                        className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Tambah Data Manual
                    </button>
                </div>

                {/* TABLE VIEW */}
                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50/50 border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Pengirim</th>
                                    <th className="px-6 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Penerima</th>
                                    <th className="px-6 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Pesan</th>
                                    <th className="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {isLoading ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center text-slate-400 italic">
                                            Memuat data...
                                        </td>
                                    </tr>
                                ) : messages.map(msg => (
                                    <tr key={msg.id} className="hover:bg-slate-50/80 transition-colors group text-sm md:text-base">
                                        <td className="px-6 py-5">
                                            <div>
                                                <p className="font-bold text-slate-800">{msg.name}</p>
                                                <p className="text-xs text-slate-500">{msg.sender_email}</p>
                                                {msg.institution && (
                                                    <p className="text-[10px] text-indigo-600 font-bold mt-1 uppercase tracking-tighter">🏢 {msg.institution}</p>
                                                )}
                                                {msg.phone && (
                                                    <p className="text-[10px] text-slate-400 mt-1">📞 {msg.phone}</p>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-semibold text-slate-700">{msg.target_email || '-'}</p>
                                        </td>
                                        <td className="px-6 py-5 max-w-xs">
                                            <p className="text-sm text-slate-600 line-clamp-2 italic">"{msg.message}"</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button
                                                    onClick={() => openModal(msg)}
                                                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-transparent hover:border-indigo-100"
                                                    title="Edit"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(msg.id)}
                                                    className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100"
                                                    title="Hapus"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!isLoading && messages.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center text-slate-400 italic">
                                            <div className="text-5xl mb-4">📭</div>
                                            Data tidak ditemukan
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* CREATE/EDIT MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" onClick={closeModal}>
                    <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
                        <div className="flex items-start justify-between mb-8">
                            <div>
                                <h3 className="text-2xl font-black text-slate-800">
                                    {editingMessage ? 'Edit Pesan Manual' : 'Tambah Pesan Manual'}
                                </h3>
                                <p className="text-sm text-slate-500">Silakan isi formulir di bawah dengan lengkap.</p>
                            </div>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 p-2 rounded-xl">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Nama Pengirim</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none"
                                        placeholder="Masukkan nama..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email Pengirim</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.sender_email}
                                        onChange={(e) => setFormData({ ...formData, sender_email: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none"
                                        placeholder="email@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email Penerima</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.target_email}
                                        onChange={(e) => setFormData({ ...formData, target_email: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none"
                                        placeholder="tujuan@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Instansi (Opsional)</label>
                                    <input
                                        type="text"
                                        value={formData.institution}
                                        onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none"
                                        placeholder="Contoh: PT. Maju Jaya"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">No. Telepon (Opsional)</label>
                                    <input
                                        type="text"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none"
                                        placeholder="08xxxxxxxx"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Pesan</label>
                                <textarea
                                    required
                                    rows="4"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none resize-none"
                                    placeholder="Tulis pesan di sini..."
                                ></textarea>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="flex-[2] py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                                >
                                    {editingMessage ? 'Simpan Perubahan' : 'Tambah Data'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scale-in {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.2s ease-out; }
                .animate-scale-in { animation: scale-in 0.2s ease-out; }
            ` }} />
        </div>
    );
}
