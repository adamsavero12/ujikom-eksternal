import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchUsers();
  }, []);

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredUsers(users);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredUsers(users.filter(u =>
        (u.name?.toLowerCase().includes(query)) ||
        (u.email?.toLowerCase().includes(query))
      ));
    }
  }, [searchQuery, users]);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
      setFilteredUsers(res.data);
    } catch (err) {
      console.error(err);
      alert('Gagal memuat data users');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, currentName, newRole) => {
    setUpdatingId(userId);
    try {
      await api.put(`/users/${userId}`, {
        name: currentName,
        role: newRole
      });

      // Update local state
      setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Gagal mengubah role');
      fetchUsers();
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (userId === currentUser?.id) {
      alert('❌ Anda tidak dapat menghapus akun Anda sendiri!');
      return;
    }

    if (!confirm(`Yakin ingin menghapus user "${userName}"? Action ini tidak dapat dibatalkan.`)) {
      return;
    }

    try {
      await api.delete(`/users/${userId}`);
      setUsers(users.filter(u => u.id !== userId));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Gagal menghapus user');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">Users Management</h2>
          <p className="text-sm sm:text-base text-slate-500 font-medium tracking-tight">Monitoring pengguna terdaftar</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          {/* Search Bar */}
          <div className="relative group w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Cari user..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all shadow-sm group-hover:border-slate-300"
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

          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl px-4 py-2 flex items-center space-x-2 shrink-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total</span>
            <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-lg font-bold text-base sm:text-lg">{users.length}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl shadow-purple-200 relative overflow-hidden group hover:scale-[1.01] transition-transform">
            <div className="absolute right-0 top-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative z-10">
              <p className="text-white/80 font-bold text-xs uppercase tracking-wide mb-1">Administrator</p>
              <h3 className="text-3xl sm:text-4xl font-black">{users.filter(u => u.role === 'admin').length}</h3>
              <p className="text-[10px] text-white/60 mt-2 uppercase tracking-tighter">Privileged access</p>
            </div>
            <div className="absolute right-6 bottom-6 text-3xl sm:text-4xl opacity-20 transform group-hover:rotate-12 transition-transform">👑</div>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden group hover:scale-[1.01] transition-transform">
            <div className="absolute right-0 top-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative z-10">
              <p className="text-white/80 font-bold text-xs uppercase tracking-wide mb-1">Regular Users</p>
              <h3 className="text-3xl sm:text-4xl font-black">{users.filter(u => u.role === 'user').length}</h3>
              <p className="text-[10px] text-white/60 mt-2 uppercase tracking-tighter">Standard access</p>
            </div>
            <div className="absolute right-6 bottom-6 text-3xl sm:text-4xl opacity-20 transform group-hover:rotate-12 transition-transform">👤</div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <div className="text-5xl mb-4 opacity-20">{searchQuery ? '🔍' : '👥'}</div>
              <p className="font-bold text-lg">{searchQuery ? `User "${searchQuery}" tidak ditemukan` : 'Tidak ada data user'}</p>
              <p className="text-sm mt-1">{searchQuery ? 'Coba cari dengan nama atau email lain' : 'Belum ada pengguna yang terdaftar'}</p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-indigo-600 font-bold text-sm hover:underline"
                >
                  Hapus pencarian
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="overflow-x-auto shadow-inner">
                <table className="w-full">
                  <thead className="bg-slate-50/50 border-b border-slate-100">
                    <tr>
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-left text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">User Profile</th>
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-left text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Access</th>
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-left text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider hidden md:table-cell">Email Address</th>
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-left text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:table-cell">Joined Date</th>
                      <th className="px-4 sm:px-6 py-4 sm:py-5 text-right text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginatedUsers.map(user => (
                      <tr key={user.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="px-4 sm:px-6 py-4">
                          <div className="flex items-center space-x-3 sm:space-x-4">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-md group-hover:scale-110 transition-transform">
                              {user.name?.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-slate-800 text-sm sm:text-base truncate">{user.name}</p>
                              <p className="text-[10px] text-slate-400 block md:hidden truncate">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <select
                            value={user.role}
                            disabled={updatingId === user.id}
                            onChange={(e) => handleRoleChange(user.id, user.name, e.target.value)}
                            className={`inline-flex items-center px-1 sm:px-2 py-0.5 rounded-lg text-[9px] sm:text-[10px] font-bold uppercase tracking-wide border cursor-pointer outline-none transition-all ${user.role === 'admin'
                              ? 'bg-purple-50 text-purple-700 border-purple-100 hover:bg-purple-100'
                              : 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100'
                              } ${updatingId === user.id ? 'opacity-50 animate-pulse' : ''}`}
                          >
                            <option value="user">👤 User</option>
                            <option value="admin">👑 Admin</option>
                          </select>
                        </td>
                        <td className="px-4 sm:px-6 py-4 hidden md:table-cell">
                          <span className="text-xs sm:text-sm font-medium text-slate-600 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100 group-hover:border-indigo-100 group-hover:text-indigo-600 transition-colors">
                            {user.email}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 hidden sm:table-cell">
                          <span className="text-xs sm:text-sm text-slate-500">
                            {user.created_at ? new Date(user.created_at).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            }) : '-'}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteUser(user.id, user.name)}
                            className={`p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all ${user.id === currentUser?.id ? 'opacity-20 cursor-not-allowed grayscale' : 'active:scale-90'}`}
                            title={user.id === currentUser?.id ? "Cannot delete self" : "Delete User"}
                            disabled={user.id === currentUser?.id}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination UI */}
              {filteredUsers.length > itemsPerPage && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-slate-50/50 border-t border-slate-100">
                  <p className="text-xs sm:text-sm text-slate-500 font-medium order-2 sm:order-1">
                    Showing <span className="text-slate-900 font-bold">{Math.min(filteredUsers.length, (currentPage - 1) * itemsPerPage + 1)}</span> to{' '}
                    <span className="text-slate-900 font-bold">{Math.min(filteredUsers.length, currentPage * itemsPerPage)}</span> of{' '}
                    <span className="text-slate-900 font-bold">{filteredUsers.length}</span> users
                  </p>
                  <div className="flex items-center space-x-2 order-1 sm:order-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all font-bold shadow-sm"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <div className="flex items-center space-x-1">
                      {[...Array(Math.ceil(filteredUsers.length / itemsPerPage))].map((_, i) => {
                        const pageNum = i + 1;
                        if (
                          pageNum === 1 ||
                          pageNum === Math.ceil(filteredUsers.length / itemsPerPage) ||
                          (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                        ) {
                          return (
                            <button
                              key={i}
                              onClick={() => setCurrentPage(pageNum)}
                              className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${currentPage === pageNum
                                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                                  : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200 shadow-sm'
                                }`}
                            >
                              {pageNum}
                            </button>
                          );
                        }
                        if (
                          (pageNum === 2 && currentPage > 3) ||
                          (pageNum === Math.ceil(filteredUsers.length / itemsPerPage) - 1 && currentPage < Math.ceil(filteredUsers.length / itemsPerPage) - 2)
                        ) {
                          return <span key={i} className="text-slate-400">...</span>;
                        }
                        return null;
                      })}
                    </div>
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(Math.ceil(filteredUsers.length / itemsPerPage), prev + 1))}
                      disabled={currentPage === Math.ceil(filteredUsers.length / itemsPerPage)}
                      className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all font-bold shadow-sm"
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
        </div>
      </div>
    </div>
  );
}
