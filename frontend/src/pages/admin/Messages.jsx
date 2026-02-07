import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchMessages();
  }, []);

  // Reset to first page when filter or search changes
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
        (m.name?.toLowerCase().includes(query)) ||
        (m.sender_email?.toLowerCase().includes(query)) ||
        (m.target_email?.toLowerCase().includes(query)) ||
        (m.message?.toLowerCase().includes(query)) ||
        (m.institution?.toLowerCase().includes(query)) ||
        (m.phone?.toLowerCase().includes(query))
      );
    }

    setFilteredMessages(result);
  }, [filter, messages, searchQuery]);

  const fetchMessages = async () => {
    try {
      const res = await api.get('/guestbook/status');
      setMessages(res.data);
      setFilteredMessages(res.data);
    } catch (err) {
      console.error(err);
      alert('Gagal memuat pesan');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.patch(`/guestbook/${id}/status`, { status });
      fetchMessages();
    } catch (err) {
      alert('❌ Gagal mengubah status: ' + (err.response?.data?.message || 'Server error'));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus pesan ini?')) return;

    try {
      await api.delete(`/guestbook/${id}`);
      fetchMessages();
    } catch (err) {
      alert('❌ Gagal menghapus pesan: ' + (err.response?.data?.message || 'Server error'));
    }
  };

  const getStatusColor = (status) => {
    if (status === 'approved') return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
    if (status === 'rejected') return 'bg-rose-100 text-rose-700 border border-rose-200';
    return 'bg-amber-100 text-amber-700 border border-amber-200';
  };

  const filterCounts = {
    all: messages.length,
    pending: messages.filter(m => m.status === 'pending').length,
    approved: messages.filter(m => m.status === 'approved').length,
    rejected: messages.filter(m => m.status === 'rejected').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  const paginatedMessages = filteredMessages.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">Messages Management</h2>
          <p className="text-sm sm:text-base text-slate-500 font-medium">Kelola semua pesan dari sini</p>
        </div>

        {/* Search Bar */}
        <div className="relative group w-full lg:max-w-md">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Cari nama, email, atau isi pesan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all shadow-sm group-hover:border-slate-300"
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
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-nowrap md:flex-wrap gap-2 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide md:overflow-visible md:mx-0 md:px-0">
        {[
          { key: 'all', label: 'Semua', icon: '📋' },
          { key: 'pending', label: 'Pending', icon: '⏳' },
          { key: 'approved', label: 'Approved', icon: '✅' },
          { key: 'rejected', label: 'Rejected', icon: '❌' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center whitespace-nowrap ${filter === tab.key
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105'
              : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-indigo-100'
              }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
            <span className={`ml-2 px-1.5 py-0.5 rounded text-[10px] ${filter === tab.key ? 'bg-white/20' : 'bg-slate-100 text-slate-500'
              }`}>{filterCounts[tab.key]}</span>
          </button>
        ))}
      </div>

      {/* Empty State */}
      {filteredMessages.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center text-slate-400 border border-slate-100 shadow-xl">
          <div className="text-6xl mb-4 opacity-30">
            {searchQuery ? '🔍' : '📭'}
          </div>
          <p className="text-lg font-bold">
            {searchQuery ? `Tidak ditemukan "${searchQuery}"` : 'Tidak ada pesan'}
          </p>
          <p className="text-sm">
            {searchQuery
              ? 'Coba gunakan kata kunci lain'
              : `Belum ada pesan dengan status ${filter === 'all' ? '' : filter}`}
          </p>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="mt-6 text-indigo-600 font-bold text-sm hover:underline"
            >
              Hapus pencarian
            </button>
          )}
        </div>
      ) : (
        <>
          {/* MOBILE LIST VIEW (Visible only on small screens) */}
          <div className="md:hidden space-y-4">
            {paginatedMessages.map(msg => (
              <div key={msg.id} className="bg-white p-5 rounded-2xl shadow-lg border border-slate-100 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm leading-tight">{msg.name}</h4>
                      <p className="text-[10px] text-slate-400">{new Date(msg.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${getStatusColor(msg.status)}`}>
                    {msg.status}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Keperluan Ke:</p>
                  <p className="text-xs font-semibold text-indigo-600 truncate">{msg.target_email}</p>
                </div>

                {msg.institution && (
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Instansi:</p>
                    <p className="text-xs font-semibold text-slate-700 truncate">{msg.institution}</p>
                  </div>
                )}

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{msg.message}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex space-x-2">
                    {msg.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleUpdateStatus(msg.id, 'approved')}
                          className="p-2 text-emerald-600 bg-emerald-50 rounded-lg border border-emerald-100 active:scale-95 transition-transform"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(msg.id, 'rejected')}
                          className="p-2 text-rose-600 bg-rose-50 rounded-lg border border-rose-100 active:scale-95 transition-transform"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="p-2 text-slate-400 bg-slate-50 rounded-lg border border-slate-200 active:scale-95 transition-transform"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  <button
                    onClick={() => setSelectedMessage(msg)}
                    className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg active:scale-95 transition-transform"
                  >
                    Detail →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* TABLE VIEW (Visible on larger screens) */}
          <div className="hidden md:block bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Pengirim</th>
                    <th className="px-6 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Penerima</th>
                    <th className="px-6 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Pesan</th>
                    <th className="px-6 py-5 text-center text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedMessages.map(msg => (
                    <tr key={msg.id} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-slate-800 text-sm sm:text-base">{msg.name}</p>
                          <p className="text-xs text-slate-500">{msg.sender_email}</p>
                          {msg.institution && (
                            <p className="text-[10px] text-indigo-600 font-bold mt-1">🏢 {msg.institution}</p>
                          )}
                          {msg.phone && (
                            <p className="text-[10px] text-slate-400 mt-1">📞 {msg.phone}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-700">{msg.target_email}</p>
                      </td>
                      <td className="px-6 py-4 max-w-xs">
                        <p className="text-sm text-slate-600 line-clamp-2">{msg.message}</p>
                        <button
                          onClick={() => setSelectedMessage(msg)}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Lihat detail →
                        </button>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-block ${getStatusColor(msg.status)}`}>
                          {msg.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end space-x-2">
                          {msg.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(msg.id, 'approved')}
                                className="p-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-100 shadow-sm"
                                title="Approve"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(msg.id, 'rejected')}
                                className="p-2 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors border border-rose-100 shadow-sm"
                                title="Reject"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => handleDelete(msg.id)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination UI */}
          {filteredMessages.length > itemsPerPage && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs sm:text-sm text-slate-500 font-medium order-2 sm:order-1">
                Showing <span className="text-slate-900 font-bold">{Math.min(filteredMessages.length, (currentPage - 1) * itemsPerPage + 1)}</span> to{' '}
                <span className="text-slate-900 font-bold">{Math.min(filteredMessages.length, currentPage * itemsPerPage)}</span> of{' '}
                <span className="text-slate-900 font-bold">{filteredMessages.length}</span> messages
              </p>
              <div className="flex items-center space-x-2 order-1 sm:order-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all font-bold"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="flex items-center space-x-1">
                  {[...Array(Math.ceil(filteredMessages.length / itemsPerPage))].map((_, i) => {
                    const pageNum = i + 1;
                    // Only show first, last, and pages around current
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
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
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
                  className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all font-bold"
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
          <div className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-slate-800">Detail Pesan</h3>
              <button
                onClick={() => setSelectedMessage(null)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1"
              >
                <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 bg-slate-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-100">
                <div>
                  <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Pengirim</label>
                  <p className="text-slate-900 font-bold text-base sm:text-lg">{selectedMessage.name}</p>
                  <p className="text-slate-500 text-xs sm:text-sm">{selectedMessage.sender_email}</p>
                </div>
                <div className="sm:text-right">
                  <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Status</label>
                  <div className="mt-1">
                    <span className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider ${getStatusColor(selectedMessage.status)}`}>
                      {selectedMessage.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border-l-4 border-indigo-500 pl-4 py-2">
                <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Isi Pesan</label>
                <p className="text-slate-800 mt-2 text-sm sm:text-base whitespace-pre-wrap leading-relaxed">
                  {selectedMessage.message}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-4">
                <div>
                  <span className="font-bold">Kepada:</span> {selectedMessage.target_email}
                </div>
                {selectedMessage.phone && (
                  <div><span className="font-bold">Telp:</span> {selectedMessage.phone}</div>
                )}
                {selectedMessage.institution && (
                  <div><span className="font-bold">Instansi:</span> {selectedMessage.institution}</div>
                )}
                <div>
                  <span className="font-bold">Tanggal:</span> {new Date(selectedMessage.created_at).toLocaleString('id-ID')}
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-6 border-t border-slate-100">
              {selectedMessage.status === 'pending' && (
                <>
                  <button
                    onClick={() => {
                      handleUpdateStatus(selectedMessage.id, 'approved');
                      setSelectedMessage(null);
                    }}
                    className="order-1 sm:order-none px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                  >
                    ✅ Approve
                  </button>
                  <button
                    onClick={() => {
                      handleUpdateStatus(selectedMessage.id, 'rejected');
                      setSelectedMessage(null);
                    }}
                    className="order-2 sm:order-none px-6 py-2.5 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200"
                  >
                    ❌ Reject
                  </button>
                </>
              )}
              <button
                onClick={() => setSelectedMessage(null)}
                className="order-3 sm:order-none px-6 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
