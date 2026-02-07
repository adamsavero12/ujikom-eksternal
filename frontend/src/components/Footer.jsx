export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 mt-auto shadow-inner border-t border-slate-700/50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 md:py-16 text-center md:text-left">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                    {/* About */}
                    <div className="space-y-4 flex flex-col items-center md:items-start">
                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                            Buku Tamu Digital
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                            Platform modern untuk mengelola pesan tamu dengan mudah, aman, dan efisien. Dilengkapi dengan sistem approval dan notifikasi real-time.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            {['twitter', 'facebook', 'instagram', 'github'].map((social) => (
                                <a key={social} href="#" className="w-9 h-9 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center hover:bg-indigo-600 transition-all hover:scale-110 shadow-lg group/social">
                                    <span className="sr-only">{social}</span>
                                    <div className="w-4 h-4 bg-slate-400 group-hover/social:bg-white rounded-sm transition-colors"></div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
                            Navigasi
                            <span className="absolute bottom-0 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 w-8 h-1 bg-indigo-500 rounded-full"></span>
                        </h3>
                        <ul className="space-y-3 sm:space-y-4 text-sm w-full">
                            <li>
                                <a href="/" className="hover:text-indigo-400 transition-colors flex items-center justify-center md:justify-start group">
                                    <span className="hidden md:inline-block w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3 group-hover:w-3 transition-all"></span>
                                    Home Page
                                </a>
                            </li>
                            <li>
                                <a href="/login" className="hover:text-indigo-400 transition-colors flex items-center justify-center md:justify-start group">
                                    <span className="hidden md:inline-block w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3 group-hover:w-3 transition-all"></span>
                                    Login Akun
                                </a>
                            </li>
                            <li>
                                <a href="/register" className="hover:text-indigo-400 transition-colors flex items-center justify-center md:justify-start group">
                                    <span className="hidden md:inline-block w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3 group-hover:w-3 transition-all"></span>
                                    Register Akun
                                </a>
                            </li>
                            <li>
                                <a href="/about" className="hover:text-indigo-400 transition-colors flex items-center justify-center md:justify-start group">
                                    <span className="hidden md:inline-block w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3 group-hover:w-3 transition-all"></span>
                                    Tentang Kami
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
                            Hubungi Kami
                            <span className="absolute bottom-0 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 w-8 h-1 bg-indigo-500 rounded-full"></span>
                        </h3>
                        <ul className="space-y-4 text-sm w-full">
                            <li className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4 group">
                                <div className="p-2.5 bg-slate-800 rounded-xl group-hover:bg-indigo-600 transition-colors border border-slate-700 group-hover:border-indigo-500 shadow-lg">
                                    <svg className="w-5 h-5 text-slate-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-slate-500 mb-0.5 tracking-wider">Email Support</p>
                                    <span className="text-white group-hover:text-indigo-400 transition-colors">support@bukutamu.com</span>
                                </div>
                            </li>
                            <li className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4 group">
                                <div className="p-2.5 bg-slate-800 rounded-xl group-hover:bg-indigo-600 transition-colors border border-slate-700 group-hover:border-indigo-500 shadow-lg">
                                    <svg className="w-5 h-5 text-slate-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-slate-500 mb-0.5 tracking-wider">Call Center</p>
                                    <span className="text-white group-hover:text-indigo-400 transition-colors">+62 857-4567-7890</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0 text-xs sm:text-sm text-slate-500">
                    <p className="max-w-xs md:max-w-none">
                        &copy; {new Date().getFullYear()} Buku Tamu Digital.
                        <span className="block sm:inline ml-1 text-slate-600 uppercase font-black tracking-tighter">Originally Made with ADAM & SONNET.</span>
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-indigo-400 transition-colors underline-offset-4 hover:underline">Privacy Policy</a>
                        <a href="#" className="hover:text-indigo-400 transition-colors underline-offset-4 hover:underline">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
