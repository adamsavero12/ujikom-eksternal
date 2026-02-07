import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menu = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
    { name: 'Messages', path: '/admin/messages', icon: '💬' },
    { name: 'Users', path: '/admin/users', icon: '👥' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 relative">
      {/* MOBILE TOGGLE BUTTON */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-indigo-700 transition-all active:scale-95"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <aside className={`
        fixed lg:sticky top-0 lg:top-16
        w-72 h-screen lg:h-[calc(100vh-64px)] 
        bg-slate-900 text-white shadow-2xl 
        flex flex-col z-50 lg:z-20 
        transition-all duration-300 ease-in-out
        ${sidebarOpen ? 'left-0' : '-left-72 lg:left-0'}
        overflow-y-auto border-t border-slate-800
      `}>
        <div className="p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur flex justify-between items-center">
          <div>
            <h2 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 uppercase">Admin Panel</h2>
            <p className="text-[10px] text-slate-500 font-medium tracking-wider mt-1 uppercase">Management System</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          {menu.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 font-medium ${isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-900/50 scale-[1.02]'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Admin Profile Mini */}
        <div className="p-4 m-4 bg-slate-800/50 rounded-2xl border border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* PAGE CONTENT */}
        <section className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 relative p-4 sm:p-6 lg:p-10">
          {/* Background Decor */}
          <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-indigo-50/50 to-transparent -z-10"></div>
          <Outlet />
        </section>
      </main>
    </div>
  );
}
