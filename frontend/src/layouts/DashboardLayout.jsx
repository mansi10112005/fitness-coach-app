import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

function DashboardLayout({ navItems, children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-bg flex">
      <aside className="w-64 bg-surface/60 border-r border-white/10 flex flex-col p-6">
        <div className="text-white font-bold text-xl mb-10">FitCoach</div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : 'text-text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 pt-4">
          <div className="text-white text-sm font-medium mb-1">{user?.name}</div>
          <div className="text-text-muted text-xs mb-4 capitalize">{user?.role}</div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-text-muted hover:text-primary text-sm transition-colors"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}

export default DashboardLayout;