import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';

export default function MyMessages() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [filteredMessages, setFilteredMessages] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [selectedMessage, setSelectedMessage] = useState(null);

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchMessages();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    // Reset pagination when filter or search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [filter, searchQuery]);

    useEffect(() => {
        let result = messages;

        // Status filter
        if (filter !== 'all') {
            result = result.filter(m => m.status === filter);
        }

        // Search filter
        if (searchQuery.trim() !== '') {
            const query = searchQuery.toLowerCase();
            result = result.filter(m =>
                (m.target_email?.toLowerCase().includes(query)) ||
                (m.message?.toLowerCase().includes(query)) ||
                (m.institution?.toLowerCase().includes(query))
            );
        }

        setFilteredMessages(result);
    }, [filter, messages, searchQuery]);

    const fetchMessages = async () => {
        try {
            const res = await api.get('/guestbook');
            setMessages(res.data);
            setFilteredMessages(res.data);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) {
                navigate('/login');
            } else {
                alert('Gagal memuat pesan');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Yakin ingin menghapus pesan ini?')) return;

        try {
            await api.delete(`/guestbook/${id}`);
            alert('✅ Pesan berhasil dihapus');
            fetchMessages();
        } catch (err) {
            alert('❌ Gagal menghapus pesan: ' + (err.response?.data?.message || 'Server error'));
        }
    };

    const getStatusColor = (status) => {
        if (status === 'approved') return 'bg-emerald-100 text-emerald-700 border-emerald-200';
        if (status === 'rejected') return 'bg-rose-100 text-rose-700 border-rose-200';
        return 'bg-amber-100 text-amber-700 border-amber-200';
    };

    const getStatusBorder = (status) => {
        if (status === 'approved') return 'border-l-emerald-500';
        if (status === 'rejected') return 'border-l-rose-500';
        return 'border-l-amber-500';
    };

    const filterCounts = {
        all: messages.length,
        pending: messages.filter(m => m.status === 'pending').length,
        approved: messages.filter(m => m.status === 'approved').length,
        rejected: messages.filter(m => m.status === 'rejected').length
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
            </div>
        );
    }

    const paginatedMessages = filteredMessages.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="min-h-screen pt-12 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
            {/* Decorative BG */}
            <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-indigo-50 to-slate-50 -z-10"></div>

            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center justify-center p-4 bg-white rounded-2xl shadow-lg mb-6 transform hover:scale-105 transition-transform cursor-pointer group">
                        <span className="text-4xl group-hover:rotate-12 transition-transform">📬</span>
                    </Link>
                    <h1 className="text-4xl font-black text-slate-900 mb-2">My Messages</h1>
                    <p className="text-lg text-slate-500">
                        Riwayat pesan yang telah Anda kirim
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-md mx-auto relative group mb-8">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Cari penerima, instansi, atau isi pesan..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all shadow-sm group-hover:border-slate-300"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-3 justify-center">
                    {[
                        { key: 'all', label: 'All Messages', icon: '📋' },
                        { key: 'pending', label: 'Pending', icon: '⏳' },
                        { key: 'approved', label: 'Approved', icon: '✅' },
                        { key: 'rejected', label: 'Rejected', icon: '❌' }
                    ].map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setFilter(tab.key)}
                            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${filter === tab.key
                                ? 'bg-slate-900 text-white shadow-lg shadow-slate-300 transform -translate-y-1'
                                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                                }`}
                        >
                            <span className="mr-2">{tab.icon}</span> {tab.label}
                            <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${filter === tab.key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                                }`}>
                                {filterCounts[tab.key]}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Messages Grid */}
                {filteredMessages.length === 0 ? (
                    <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-16 text-center border dashed border-2 border-slate-300">
                        <div className="text-6xl mb-4 opacity-50">
                            {searchQuery ? '🔍' : '📭'}
                        </div>
                        <p className="text-xl font-bold text-slate-800 mb-2">
                            {searchQuery ? `"${searchQuery}" tidak ditemukan` : 'Tidak ada pesan ditemukan'}
                        </p>
                        <p className="text-slate-500 mb-8 max-w-sm mx-auto">
                            {searchQuery
                                ? 'Coba cari dengan kata kunci lain atau periksa filter status'
                                : `Anda belum memiliki pesan dengan status "${filter}".`}
                        </p>
                        {searchQuery ? (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="px-8 py-4 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-lg font-bold"
                            >
                                Hapus Pencarian
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate('/')}
                                className="px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-200 font-bold"
                            >
                                ✍️ Kirim Pesan Baru
                            </button>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {paginatedMessages.map(msg => (
                                <div
                                    key={msg.id}
                                    className={`bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 p-6 flex flex-col h-full group hover:-translate-y-1 border-l-4 ${getStatusBorder(msg.status)}`}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(msg.status)}`}>
                                            {msg.status}
                                        </span>
                                        <button
                                            onClick={() => handleDelete(msg.id)}
                                            className="p-2 text-slate-300 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                                            title="Delete"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>

                                    <div className="space-y-4 flex-1">
                                        <div>
                                            <label className="text-xs font-bold text-slate-400 uppercase">Kepada</label>
                                            <p className="text-sm font-bold text-slate-800 break-all">{msg.target_email}</p>
                                        </div>

                                        {msg.institution && (
                                            <div>
                                                <label className="text-xs font-bold text-slate-400 uppercase">Instansi</label>
                                                <p className="text-sm font-semibold text-slate-700">{msg.institution}</p>
                                            </div>
                                        )}

                                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                            <p className="text-sm text-slate-600 line-clamp-3 italic">"{msg.message}"</p>
                                        </div>
                                    </div>

                                    <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                                        <p className="text-xs text-slate-400 font-medium">
                                            {new Date(msg.created_at).toLocaleDateString('id-ID', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </p>
                                        <button
                                            onClick={() => setSelectedMessage(msg)}
                                            className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                                        >
                                            Lihat Detail →
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination UI */}
                        {filteredMessages.length > itemsPerPage && (
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 bg-white/80 backdrop-blur p-4 rounded-2xl border border-slate-200 shadow-lg">
                                <p className="text-xs sm:text-sm text-slate-500 font-medium order-2 sm:order-1 px-2">
                                    Displaying <span className="text-slate-900 font-bold">{Math.min(filteredMessages.length, (currentPage - 1) * itemsPerPage + 1)}</span> -{' '}
                                    <span className="text-slate-900 font-bold">{Math.min(filteredMessages.length, currentPage * itemsPerPage)}</span> of{' '}
                                    <span className="text-slate-900 font-bold">{filteredMessages.length}</span> messages
                                </p>
                                <div className="flex items-center space-x-2 order-1 sm:order-2">
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                        disabled={currentPage === 1}
                                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <div className="flex items-center space-x-1">
                                        {[...Array(Math.ceil(filteredMessages.length / itemsPerPage))].map((_, i) => {
                                            const pageNum = i + 1;
                                            if (
                                                pageNum === 1 ||
                                                pageNum === Math.ceil(filteredMessages.length / itemsPerPage) ||
                                                (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                                            ) {
                                                return (
                                                    <button
                                                        key={i}
                                                        onClick={() => setCurrentPage(pageNum)}
                                                        className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${currentPage === pageNum
                                                                ? 'bg-slate-900 text-white shadow-lg'
                                                                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
                                                            }`}
                                                    >
                                                        {pageNum}
                                                    </button>
                                                );
                                            }
                                            if (
                                                (pageNum === 2 && currentPage > 3) ||
                                                (pageNum === Math.ceil(filteredMessages.length / itemsPerPage) - 1 && currentPage < Math.ceil(filteredMessages.length / itemsPerPage) - 2)
                                            ) {
                                                return <span key={i} className="text-slate-400">...</span>;
                                            }
                                            return null;
                                        })}
                                    </div>
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(Math.ceil(filteredMessages.length / itemsPerPage), prev + 1))}
                                        disabled={currentPage === Math.ceil(filteredMessages.length / itemsPerPage)}
                                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}

                {/* Detail Modal */}
                {selectedMessage && (
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" onClick={() => setSelectedMessage(null)}>
                        <div className="bg-white rounded-3xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <h3 className="text-2xl font-black text-slate-900">Detail Pesan</h3>
                                    <p className="text-slate-500 text-sm">ID: #{selectedMessage.id}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedMessage(null)}
                                    className="p-2 bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                <div className="space-y-6">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Status</label>
                                        <span className={`inline-flex px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(selectedMessage.status)}`}>
                                            {selectedMessage.status}
                                        </span>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Tanggal</label>
                                        <p className="text-slate-800 font-semibold">
                                            {new Date(selectedMessage.created_at).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Penerima</label>
                                        <p className="text-slate-800 font-semibold">{selectedMessage.target_email}</p>
                                    </div>
                                    {selectedMessage.institution && (
                                        <div>
                                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Instansi</label>
                                            <p className="text-slate-800 font-semibold">{selectedMessage.institution || '-'}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-8">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Isi Pesan</label>
                                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                                    {selectedMessage.message}
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={() => setSelectedMessage(null)}
                                    className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg"
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
