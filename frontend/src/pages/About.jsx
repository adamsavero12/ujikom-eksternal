import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function About() {
    const { user } = useAuth();
    const features = [
        {
            title: 'Digitalisasi Buku Tamu',
            description: 'Gantikan buku tamu fisik yang membosankan dengan platform digital yang elegan dan modern. Memudahkan pengelolaan data tamu secara rapi dan terstruktur.',
            icon: '🏛️'
        },
        {
            title: 'Sistem Approval Cerdas',
            description: 'Setiap pesan yang masuk harus melalui verifikasi penerima melalui tautan khusus yang dikirimkan secara otomatis via email untuk keamanan data.',
            icon: '🛡️'
        },
        {
            title: 'Dashboard Admin Full Kontrol',
            description: 'Admin memiliki kontrol penuh untuk memantau trafik, mengelola pengguna, dan meninjau seluruh pesan yang keluar-masuk dalam sistem.',
            icon: '📊'
        },
        {
            title: 'Real-time Search & Pagination',
            description: 'Dilengkapi dengan fitur pencarian instan dan penomoran halaman yang memudahkan pencarian data bahkan dalam skala besar.',
            icon: '🔍'
        },
        {
            title: 'Personalisasi Profil',
            description: 'Pengguna dapat mendaftarkan akun untuk menyimpan riwayat pesan mereka dan melakukan pembaruan profil secara mandiri.',
            icon: '👤'
        },
        {
            title: 'Desain Responsif & Premium',
            description: 'Tampilan website yang adaptif di berbagai perangkat, mulai dari desktop hingga smartphone, dengan estetika desain modern.',
            icon: '✨'
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Ornaments */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-purple-100 rounded-full blur-3xl opacity-50"></div>
            </div>

            <div className="max-w-6xl mx-auto space-y-20">
                {/* Hero Section */}
                <div className="text-center space-y-6">
                    <div className="inline-block p-4 bg-white rounded-3xl shadow-xl shadow-indigo-100 mb-4 animate-bounce">
                        <span className="text-5xl">📖</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tight leading-tight">
                        Mengenai <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Buku Tamu Digital</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
                        Solusi inovatif untuk transformasikan cara Anda menerima dan mengelola pesan tamu. Platform kami menggabungkan keamanan, kemudahan, dan estetika premium.
                    </p>
                </div>

                {/* Detailed Explanation */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-indigo-100/50 border border-slate-100">
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold text-slate-800">Apa Itu Buku Tamu Digital?</h2>
                            <div className="w-20 h-2 bg-indigo-600 rounded-full"></div>
                        </div>

                        <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                            <p>
                                Buku Tamu Digital adalah platform aplikasi berbasis web yang dikembangkan untuk menyederhanakan proses pengisian buku tamu konvensional menjadi digital. Aplikasi ini tidak hanya sekadar menyimpan nama, namun mengedepankan fungsionalitas pesan dua arah yang aman.
                            </p>
                            <p>
                                Kami percaya bahwa setiap kunjungan dan pesan adalah hal berharga. Oleh karena itu, kami menyediakan sistem yang memastikan pesan Anda sampai ke orang yang tepat melalui fitur verifikasi email, menjamin bahwa hanya penerima yang sah yang dapat melihat dan menyetujui pesan Anda.
                            </p>
                            <p>
                                Dengan platform ini, instansi atau individu dapat dengan mudah melacak riwayat interaksi, mengelola basis data tamu, dan memberikan respons yang lebih cepat dan profesional.
                            </p>
                        </div>

                        <div className="pt-4">
                            <Link to="/" className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                                Mulai Gunakan Sekarang
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>

                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-[50px] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                        <div className="relative bg-slate-900 rounded-[40px] p-8 aspect-square flex items-center justify-center text-center">
                            <div className="space-y-6">
                                <div className="text-8xl">🚀</div>
                                <h3 className="text-3xl font-black text-white">Modern & Secure</h3>
                                <p className="text-slate-400">Teknologi mutakhir untuk keamanan data Anda.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="space-y-12">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl md:text-4xl font-black text-slate-800">Kenapa Memilih Kami?</h2>
                        <p className="text-slate-500">Fitur-fitur unggulan yang kami tawarkan untuk Anda.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 hover:-translate-y-2 transition-all group">
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                                    {feature.icon}
                                </div>
                                <h4 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{feature.title}</h4>
                                <p className="text-slate-500 leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Vision & Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-indigo-600 p-10 rounded-[40px] text-white space-y-4 shadow-xl shadow-indigo-200">
                        <h3 className="text-2xl font-bold">Visi Kami</h3>
                        <p className="text-indigo-100 leading-relaxed">
                            Menjadi standar utama platform digitalisasi interaksi tamu-penerima di Indonesia dengan mengedepankan teknologi verifikasi yang aman dan interface yang ramah pengguna.
                        </p>
                    </div>
                    <div className="bg-purple-600 p-10 rounded-[40px] text-white space-y-4 shadow-xl shadow-purple-200">
                        <h3 className="text-2xl font-bold">Misi Kami</h3>
                        <p className="text-purple-100 leading-relaxed">
                            Membangun ekosistem komunikasi yang transparan, terdokumentasi dengan baik, dan memberikan pengalaman berkesan bagi setiap tamu yang ingin menyampaikan pesan.
                        </p>
                    </div>
                </div>

                {/* CTA Section */}
                {!user && (
                    <div className="bg-white rounded-[50px] p-12 text-center border-4 border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full opacity-50"></div>
                        <h2 className="text-3xl font-black text-slate-800 mb-6">Siap Mengubah Pengalaman Tamu Anda?</h2>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/register" className="px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl">Daftar Akun</Link>
                            <Link to="/login" className="px-10 py-4 bg-white border-2 border-slate-900 text-slate-900 font-bold rounded-2xl hover:bg-slate-50 transition-all">Masuk</Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
