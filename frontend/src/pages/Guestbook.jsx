import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Guestbook() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: '',
    sender_email: '',
    target_email: '',
    phone: '',
    institution: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ total_approved: 0, today_messages: 0 });

  // Fetch Public Stats
  useEffect(() => {
    const fetchPublicStats = async () => {
      try {
        const res = await api.get('/guestbook/public-stats');
        setStats(res.data);
      } catch (err) {
        console.error('Error fetching public stats:', err);
      }
    };
    fetchPublicStats();
  }, []);


  // Auto-fill if user is logged in
  useEffect(() => {
    if (user) {
      setForm(prev => ({
        ...prev,
        name: user.name,
        sender_email: user.email
      }));
    }
  }, [user]);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');

    if (form.message.length < 10) {
      setError('Pesan minimal 10 karakter');
      setLoading(false);
      return;
    }

    try {
      await api.post('/guestbook', form);
      setSuccess(true);

      if (!user) {
        setForm({
          name: '',
          sender_email: '',
          target_email: '',
          phone: '',
          institution: '',
          message: ''
        });
      } else {
        setForm({
          ...form,
          target_email: '',
          phone: '',
          institution: '',
          message: ''
        });
      }

      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Server error';
      setError('❌ Gagal mengirim pesan: ' + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 md:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16 relative">
          <div className="inline-flex p-3 md:p-4 bg-white rounded-2xl shadow-xl mb-6 transform hover:scale-110 transition-transform duration-300">
            <svg className="w-10 h-10 md:w-12 md:h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 leading-tight">
            Buku Tamu Digital
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-light max-w-2xl mx-auto px-4">
            Kirimkan pesan Anda dengan mudah. Kami menghargai setiap kata yang Anda sampaikan.
          </p>
          {!user && (
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:gap-4 px-4">
              <a href="/login" className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-5 py-2.5 rounded-full hover:bg-indigo-100 transition-colors shadow-sm">
                🔐 Login Member
              </a>
            </div>
          )}
        </div>

        <div className="glass rounded-3xl p-8 md:p-12 relative">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-bl-full rounded-tr-3xl"></div>

          {/* Messages */}
          {success && (
            <div className="mb-8 bg-green-50/80 backdrop-blur border border-green-200 p-4 rounded-2xl animate-fade-in-down flex items-center shadow-lg shadow-green-100">
              <div className="flex-shrink-0 bg-green-100 p-2 rounded-full">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-bold text-green-800">Berhasil Terkirim!</h3>
                <p className="text-sm text-green-700 mt-1">Pesan Anda sedang menunggu persetujuan admin.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-8 bg-red-50/80 backdrop-blur border border-red-200 p-4 rounded-2xl animate-fade-in-down flex items-center shadow-lg shadow-red-100">
              <div className="flex-shrink-0 bg-red-100 p-2 rounded-full">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-bold text-red-800">Gagal Mengirim</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {!user && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block text-sm font-bold text-slate-700 mb-2 group-hover:text-indigo-600 transition-colors">
                    Nama Lengkap <span className="text-pink-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:shadow-md"
                    placeholder="Contoh: Budi Santoso"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                    disabled={loading}
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-bold text-slate-700 mb-2 group-hover:text-indigo-600 transition-colors">
                    Email Pengirim <span className="text-pink-500">*</span>
                  </label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:shadow-md"
                    placeholder="budi@example.com"
                    value={form.sender_email}
                    onChange={e => setForm({ ...form, sender_email: e.target.value })}
                    required
                    disabled={loading}
                  />
                </div>
              </div>
            )}

            {user && (
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-6 flex items-center space-x-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-xl">
                  👋
                </div>
                <div>
                  <p className="text-sm font-bold text-indigo-900">Mengirim sebagai</p>
                  <p className="text-indigo-700">{user.name} <span className="text-indigo-400">({user.email})</span></p>
                </div>
              </div>
            )}

            <div className="group">
              <label className="block text-sm font-bold text-slate-700 mb-2 group-hover:text-indigo-600 transition-colors">
                Email Penerima <span className="text-pink-500">*</span>
              </label>
              <input
                type="email"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:shadow-md"
                placeholder="penerima@kantor.com"
                value={form.target_email}
                onChange={e => setForm({ ...form, target_email: e.target.value })}
                required
                disabled={loading}
              />
              <p className="mt-2 text-xs text-slate-500">
                ⚠️ Email penerima harus valid untuk melakukan approval pesan ini.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-sm font-bold text-slate-700 mb-2 group-hover:text-indigo-600 transition-colors">
                  Nomor Telepon
                </label>
                <input
                  type="tel"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:shadow-md"
                  placeholder="08123456789"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  disabled={loading}
                />
              </div>
              <div className="group">
                <label className="block text-sm font-bold text-slate-700 mb-2 group-hover:text-indigo-600 transition-colors">
                  Instansi / Organisasi
                </label>
                <input
                  type="text"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:shadow-md"
                  placeholder="PT Maju Mundur"
                  value={form.institution}
                  onChange={e => setForm({ ...form, institution: e.target.value })}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-sm font-bold text-slate-700 mb-2 group-hover:text-indigo-600 transition-colors">
                Isi Pesan <span className="text-pink-500">*</span>
              </label>
              <textarea
                rows={5}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-sm group-hover:shadow-md resize-none"
                placeholder="Tuliskan keperluan atau pesan Anda di sini..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
                disabled={loading}
              />
              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>Minimal 10 karakter</span>
                <span>{form.message.length} karakter</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-indigo-200 hover:shadow-2xl hover:shadow-indigo-300 hover:scale-[1.02] transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sedang Mengirim...</span>
                </>
              ) : (
                <>
                  <span>Kirim Pesan Sekarang</span>
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Stats Bar */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          <div className="bg-white/50 backdrop-blur-sm border border-white/50 p-6 rounded-3xl text-center shadow-lg transform hover:-translate-y-1 transition-all group">
            <div className="text-2xl mb-2 group-hover:scale-125 transition-transform duration-300">✅</div>
            <p className="text-3xl font-black text-indigo-600 mb-1">{stats.total_approved}</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pesan Disetujui</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm border border-white/50 p-6 rounded-3xl text-center shadow-lg transform hover:-translate-y-1 transition-all group">
            <div className="text-2xl mb-2 group-hover:scale-125 transition-transform duration-300">📈</div>
            <p className="text-3xl font-black text-purple-600 mb-1">{stats.today_messages}</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pesan Hari Ini</p>
          </div>
        </div>

        {/* How it Works Section */}
        <div className="mt-24 md:mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">Bagaimana Cara Kerjanya?</h2>
            <p className="text-slate-500">Proses sederhana untuk memastikan pesan Anda sampai kepada orang yang tepat.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Isi Data Diri',
                desc: 'Masukkan nama, email, and pesan Anda pada form yang tersedia.',
                icon: '✍️'
              },
              {
                step: '02',
                title: 'Verifikasi Penerima',
                desc: 'Penerima akan menerima email untuk memberikan persetujuan pesan.',
                icon: '📧'
              },
              {
                step: '03',
                title: 'Pesan Tersimpan',
                desc: 'Setelah disetujui, pesan Anda akan tersimpan secara permanen di sistem.',
                icon: '🛡️'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/60 backdrop-blur-sm border border-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <div className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-2">Langkah {item.step}</div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-24 md:mt-32 mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">Pertanyaan Umum</h2>
            <p className="text-slate-500">Hal-hal yang sering ditanyakan oleh pengunjung kami.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "Apakah pesan saya langsung terlihat?",
                a: "Tidak, setiap pesan memerlukan persetujuan dari penerima email (target) terlebih dahulu untuk menjaga privasi dan keamanan."
              },
              {
                q: "Kenapa saya harus memasukkan email penerima?",
                a: "Sistem kami menggunakan email tersebut untuk mengirimkan link approval. Tanpa approval, pesan tidak akan dianggap valid."
              },
              {
                q: "Apakah saya bisa melihat pesan yang pernah saya kirim?",
                a: "Ya, Anda bisa mendaftar akun dengan email yang sama untuk melihat riwayat pesan Anda di menu 'Pesan Saya'."
              }
            ].map((item, idx) => (
              <details key={idx} className="group bg-white/40 backdrop-blur-sm border border-white rounded-2xl overflow-hidden transition-all duration-300">
                <summary className="list-none p-6 flex justify-between items-center cursor-pointer font-bold text-slate-700 hover:text-indigo-600 transition-colors">
                  <span>{item.q}</span>
                  <span className="transition-transform duration-300 group-open:rotate-180">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-white/50 pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
