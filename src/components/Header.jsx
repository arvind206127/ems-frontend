import { Menu, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatDate, getInitials } from '../utils/helpers';

const Header = ({ title, subtitle, onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 h-18 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-slate-500 hidden sm:block">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/80 text-slate-600 text-xs font-medium">
          <Calendar className="w-3.5 h-3.5 text-indigo-600" />
          <span>{formatDate(new Date())}</span>
        </div>

        <div className="flex items-center gap-3 pl-2 border-l border-slate-200/80">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-slate-800 leading-tight">{user?.name}</p>
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
              {user?.role}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-bold text-sm flex items-center justify-center shadow-sm shadow-indigo-600/20">
            {getInitials(user?.name)}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
