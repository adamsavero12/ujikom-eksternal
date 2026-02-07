import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  });
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch all messages from status endpoint
      const res = await api.get('/guestbook/status');
      const messages = res.data;

      // Calculate statistics
      setStats({
        total: messages.length,
        pending: messages.filter(m => m.status === 'pending').length,
        approved: messages.filter(m => m.status === 'approved').length,
        rejected: messages.filter(m => m.status === 'rejected').length
      });

      // Get recent 5 messages
      setRecentMessages(messages.slice(0, 5));
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      alert('Gagal memuat data dashboard: ' + (err.response?.data?.message || 'Server error'));
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Pesan',
      value: stats.total,
      icon: '📬',
      color: 'from-blue-500 to-indigo-600',
      shadow: 'shadow-blue-200'
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: '⏳',
      color: 'from-amber-400 to-orange-500',
      shadow: 'shadow-orange-200'
    },
    {
      title: 'Disetujui',
      value: stats.approved,
      icon: '✅',
      color: 'from-emerald-400 to-teal-500',
      shadow: 'shadow-emerald-200'
    },
    {
      title: 'Ditolak',
      value: stats.rejected,
      icon: '❌',
      color: 'from-rose-400 to-red-500',
      shadow: 'shadow-red-200'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">Dashboard Overview</h2>
        <p className="text-sm sm:text-base text-slate-500 font-medium tracking-tight">Ringkasan aktivitas buku tamu digital</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${card.color} rounded-2xl p-5 sm:p-6 text-white shadow-xl ${card.shadow} transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group`}
          >
            {/* Decorative Circle */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-20 sm:w-24 h-20 sm:h-24 bg-white opacity-20 rounded-full blur-xl group-hover:scale-110 transition-transform"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="text-2xl sm:text-3xl">{card.icon}</span>
                <span className="text-3xl sm:text-4xl font-black tracking-tight">{card.value}</span>
              </div>
              <h3 className="font-bold text-white/90 text-xs sm:text-sm uppercase tracking-wider">{card.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Recent Messages */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-lg sm:text-xl font-bold text-slate-800">Pesan Terbaru</h3>
            <button
              onClick={() => navigate('/admin/messages')}
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center"
            >
              Lihat Semua <span className="ml-1 hidden sm:inline">→</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 overflow-hidden translate-z-0">
            {recentMessages.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-sm">Belum ada pesan terbaru</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentMessages.map(msg => (
                  <div key={msg.id} className="p-4 sm:p-6 hover:bg-slate-50 transition-colors flex items-start space-x-3 sm:space-x-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-lg sm:text-xl shadow-sm ${msg.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                        msg.status === 'approved' ? 'bg-emerald-100 text-emerald-600' :
                          'bg-red-100 text-red-600'
                      }`}>
                      {msg.status === 'pending' ? '⏳' : msg.status === 'approved' ? '✅' : '❌'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold text-slate-800 text-sm sm:text-base truncate">{msg.name}</p>
                        <span className="text-[10px] sm:text-xs font-medium text-slate-400 whitespace-nowrap ml-2">
                          {new Date(msg.created_at).toLocaleDateString('id-ID')}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-1 mb-1">{msg.message}</p>
                      <p className="text-[10px] sm:text-xs text-slate-400 truncate tracking-tight">To: {msg.target_email}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4 sm:space-y-6">
          <h3 className="text-lg sm:text-xl font-bold text-slate-800 px-1">Aksi Cepat</h3>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 p-4 sm:p-6 space-y-3 sm:space-y-4">
            <button
              onClick={() => navigate('/admin/messages')}
              className="w-full p-3 sm:p-4 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-100 rounded-xl sm:rounded-2xl text-left transition-all group"
            >
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-lg flex-shrink-0 flex items-center justify-center shadow-sm text-lg sm:text-xl group-hover:scale-110 transition-transform">💬</div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base group-hover:text-indigo-700 truncate">Kelola Pesan</h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 whitespace-nowrap">Review pesan masuk</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => navigate('/admin/users')}
              className="w-full p-3 sm:p-4 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-100 rounded-xl sm:rounded-2xl text-left transition-all group"
            >
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-lg flex-shrink-0 flex items-center justify-center shadow-sm text-lg sm:text-xl group-hover:scale-110 transition-transform">👥</div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base group-hover:text-indigo-700 truncate">Kelola User</h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 whitespace-nowrap">Lihat semua pengguna</p>
                </div>
              </div>
            </button>
            <div className="pt-2">
              <button
                onClick={() => navigate('/')}
                className="w-full p-3 sm:p-4 bg-indigo-600 text-white rounded-xl sm:rounded-2xl text-center transition-all hover:bg-indigo-700 shadow-lg shadow-indigo-100 font-bold text-sm sm:text-base"
              >
                ✍️ Buka Front Page
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
