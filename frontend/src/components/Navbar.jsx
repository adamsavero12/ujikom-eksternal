import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled
      ? 'bg-white/80 backdrop-blur-md shadow-sm border-white/20'
      : 'bg-transparent border-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 group"
          >
            <div className={`p-2 rounded-xl transition-all duration-300 ${scrolled ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-indigo-600 shadow-lg'
              }`}>
              <svg className="w-6 h-6 transform group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
              </svg>
            </div>
            <span className={`font-bold text-xl tracking-tight transition-colors ${scrolled ? 'text-slate-800' : 'text-slate-800'
              }`}>
              Buku Tamu<span className="text-indigo-600">Digital</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-all hover:scale-105 ${isActive('/')
                ? 'text-indigo-600 font-bold'
                : 'text-slate-600 hover:text-indigo-600'
                }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`font-medium transition-all hover:scale-105 ${isActive('/about')
                ? 'text-indigo-600 font-bold'
                : 'text-slate-600 hover:text-indigo-600'
                }`}
            >
              About
            </Link>

            <Link
              to="/list"
              className={`font-medium transition-all hover:scale-105 ${isActive('/list')
                ? 'text-indigo-600 font-bold'
                : 'text-slate-600 hover:text-indigo-600'
                }`}
            >
              List
            </Link>

            {!user ? (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-slate-600 hover:text-indigo-600 font-medium transition-colors hover:scale-105"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform hover:-translate-y-0.5"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-3 bg-white border border-slate-200 hover:border-indigo-200 pl-1 pr-4 py-1 rounded-full transition-all shadow-sm hover:shadow-md group"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md group-hover:scale-110 transition-transform">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-slate-700 text-sm">{user.name.split(' ')[0]}</span>
                  <svg className={`w-4 h-4 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setDropdownOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl py-2 border border-white/50 z-20 ring-1 ring-black/5 animate-fade-in-down origin-top-right">
                      <div className="px-4 py-4 border-b border-slate-100 bg-slate-50/50">
                        <p className="text-sm font-bold text-slate-800">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        <div className="mt-2">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${user.role === 'admin'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-indigo-100 text-indigo-700'
                            }`}>
                            {user.role}
                          </span>
                        </div>
                      </div>

                      <div className="py-2">
                        {user.role === 'admin' && (
                          <>
                            <Link
                              to="/admin/dashboard"
                              className="flex items-center px-4 py-2.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                              onClick={() => setDropdownOpen(false)}
                            >
                              <span className="mr-3 text-lg">📊</span> Dashboard
                            </Link>
                            <Link
                              to="/admin/messages"
                              className="flex items-center px-4 py-2.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                              onClick={() => setDropdownOpen(false)}
                            >
                              <span className="mr-3 text-lg">💬</span> Messages
                            </Link>
                            <Link
                              to="/admin/users"
                              className="flex items-center px-4 py-2.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                              onClick={() => setDropdownOpen(false)}
                            >
                              <span className="mr-3 text-lg">👥</span> Users
                            </Link>
                            <div className="border-t border-slate-100 my-1 mx-4"></div>
                          </>
                        )}

                        <Link
                          to="/my-messages"
                          className="flex items-center px-4 py-2.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span className="mr-3 text-lg">📋</span> My Messages
                        </Link>
                        <Link
                          to="/profile"
                          className="flex items-center px-4 py-2.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span className="mr-3 text-lg">👤</span> Profile
                        </Link>
                      </div>

                      <div className="border-t border-slate-100 py-2 bg-slate-50/50 rounded-b-2xl">
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors font-medium flex items-center"
                        >
                          <span className="mr-3 text-lg">🚪</span> Logout
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl py-4 animate-fade-in-down">
            <div className="flex flex-col space-y-2 px-4">
              <Link
                to="/"
                className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                🏠 Home
              </Link>
              <Link
                to="/about"
                className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                📖 About
              </Link>

              {!user ? (
                <>
                  <Link
                    to="/login"
                    className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    🔐 Login
                  </Link>
                  <Link
                    to="/register"
                    className="block bg-indigo-600 text-white px-4 py-3 rounded-xl font-medium shadow-lg shadow-indigo-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ✨ Register
                  </Link>
                </>
              ) : (
                <>
                  {user.role === 'admin' && (
                    <>
                      <Link
                        to="/admin/dashboard"
                        className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        📊 Dashboard
                      </Link>
                      <Link
                        to="/admin/messages"
                        className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        💬 Messages
                      </Link>
                      <Link
                        to="/admin/users"
                        className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        👥 Users
                      </Link>
                      <div className="border-t border-slate-100 my-2"></div>
                    </>
                  )}
                  <Link
                    to="/my-messages"
                    className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    📋 My Messages
                  </Link>
                  <Link
                    to="/profile"
                    className="block text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-indigo-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    👤 Profile
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-red-600 hover:bg-red-50 px-4 py-3 rounded-xl transition-colors font-medium border border-transparent hover:border-red-100"
                  >
                    🚪 Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
