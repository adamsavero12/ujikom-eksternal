import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';

export default function ApprovalPage() {
    const { token } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [status, setStatus] = useState('loading'); // loading, confirm, processing, success, error
    const [message, setMessage] = useState('');
    const [messageData, setMessageData] = useState(null);
    const hasVerified = useRef(false);

    // Detect action from URL path
    const action = location.pathname.includes('approve') ? 'approve' : 'reject';

    useEffect(() => {
        if (!token || hasVerified.current) return;
        hasVerified.current = true;

        const verifyToken = async () => {
            try {
                const res = await api.get(`/guestbook/verify-token/${token}`);
                setMessageData(res.data);
                setStatus('confirm');
            } catch (err) {
                setStatus('error');
                setMessage(err.response?.data?.message || 'Token tidak valid atau sudah diproses');
            }
        };

        verifyToken();
    }, [token]);

    const handleConfirm = async () => {
        setStatus('processing');
        try {
            const endpoint = action === 'approve'
                ? `/guestbook/approve/${token}`
                : `/guestbook/reject/${token}`;

            const res = await api.get(endpoint);
            setStatus('success');
            setMessage(res.data.message);
        } catch (err) {
            setStatus('error');
            setMessage(err.response?.data?.message || 'Terjadi kesalahan saat memproses');
        }
    };

    if (status === 'loading' || status === 'processing') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4 relative overflow-hidden">
                <div className="text-center relative z-10 text-white">
                    <div className="inline-block p-4 rounded-full bg-white/20 backdrop-blur-md mb-6 animate-bounce">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
                    </div>
                    <h2 className="text-2xl font-black mb-2">
                        {status === 'loading' ? 'Memverifikasi Link' : 'Memproses Permintaan'}
                    </h2>
                    <p className="text-white/80">Mohon tunggu sebentar...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12 relative overflow-hidden">
            <div className="max-w-xl w-full">
                <div className={`bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50 relative overflow-hidden ${status === 'success' ? 'shadow-emerald-200/50' : status === 'confirm' ? 'shadow-indigo-200/50' : 'shadow-red-200/50'}`}>

                    <div className={`absolute top-0 left-0 w-full h-2 ${status === 'success'
                        ? (action === 'approve' ? 'bg-emerald-500' : 'bg-red-500')
                        : status === 'confirm' ? 'bg-indigo-500' : 'bg-red-500'}`}></div>

                    {status === 'confirm' && (
                        <div className="text-center">
                            <div className={`inline-flex items-center justify-center p-6 rounded-full mb-6 ${action === 'approve' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                {action === 'approve' ? (
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                ) : (
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                )}
                            </div>

                            <h1 className="text-2xl font-black text-slate-800 mb-2">Konfirmasi {action === 'approve' ? 'Persetujuan' : 'Penolakan'}</h1>
                            <p className="text-slate-500 mb-8">Anda akan {action === 'approve' ? 'menyetujui' : 'menolak'} pesan berikut:</p>

                            <div className="bg-slate-50 rounded-2xl p-6 mb-8 text-left border border-slate-100">
                                <div className="mb-4">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Pengirim</label>
                                    <p className="font-bold text-slate-800">{messageData?.name}</p>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Pesan</label>
                                    <p className="text-sm text-slate-600 leading-relaxed italic">"{messageData?.message}"</p>
                                </div>
                            </div>

                            <button
                                onClick={handleConfirm}
                                className={`w-full px-6 py-4 text-white font-bold rounded-xl shadow-lg transform transition-all hover:-translate-y-1 active:scale-95 mb-4 ${action === 'approve' ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200' : 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'}`}
                            >
                                Ya, {action === 'approve' ? 'Setujui' : 'Tolak'} Sekarang
                            </button>

                            <button onClick={() => navigate('/')} className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">Batalkan</button>
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="text-center">
                            <div className={`inline-flex items-center justify-center p-6 rounded-full mb-6 shadow-lg transform hover:scale-110 transition-transform ${action === 'approve' ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-emerald-200' : 'bg-gradient-to-br from-rose-400 to-red-500 text-white shadow-rose-200'}`}>
                                {action === 'approve' ? (
                                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </div>
                            <h1 className="text-3xl font-black text-slate-800 mb-3">{action === 'approve' ? 'Berhasil Disetujui!' : 'Berhasil Ditolak'}</h1>
                            <p className="text-lg text-slate-600 font-medium mb-8">{message}</p>
                            <button onClick={() => navigate('/')} className="w-full px-6 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:-translate-y-1">🏠 Kembali ke Beranda</button>
                        </div>
                    )}

                    {status === 'error' && (
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center p-6 rounded-full mb-6 bg-gradient-to-br from-slate-200 to-slate-300 text-slate-500 shadow-lg"><span className="text-6xl">😕</span></div>
                            <h1 className="text-3xl font-black text-slate-800 mb-2">Terjadi Kesalahan</h1>
                            <p className="text-slate-600 mb-8 font-medium">{message}</p>
                            <div className="bg-red-50 border border-red-100 rounded-xl p-5 mb-8 text-left">
                                <p className="text-sm font-bold text-red-800 mb-2">Kemungkinan penyebab:</p>
                                <ul className="text-sm text-red-700 list-disc list-inside space-y-1">
                                    <li>Link persetujuan sudah kadaluarsa (30 hari)</li>
                                    <li>Pesan sudah diproses sebelumnya</li>
                                    <li>Token modifikasi tidak valid</li>
                                </ul>
                            </div>
                            <button onClick={() => navigate('/')} className="w-full px-6 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg">🏠 Kembali ke Beranda</button>
                        </div>
                    )}
                </div>
                <p className="text-center text-xs text-slate-400 mt-8 font-medium uppercase tracking-widest">Secure Approval System &bull; Buku Tamu Digital</p>
            </div>
        </div>
    );
}
