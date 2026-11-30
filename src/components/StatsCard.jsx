import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const COLOR_MAP = {
  indigo: {
    icon: 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100',
    accent: 'from-indigo-500 to-violet-500',
  },
  emerald: {
    icon: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100',
    accent: 'from-emerald-500 to-teal-500',
  },
  rose: {
    icon: 'bg-rose-50 text-rose-600 ring-1 ring-rose-100',
    accent: 'from-rose-500 to-pink-500',
  },
  amber: {
    icon: 'bg-amber-50 text-amber-600 ring-1 ring-amber-100',
    accent: 'from-amber-500 to-orange-500',
  },
  purple: {
    icon: 'bg-purple-50 text-purple-600 ring-1 ring-purple-100',
    accent: 'from-purple-500 to-indigo-500',
  },
};

const StatsCard = ({ title, value, icon: Icon, color = 'indigo', subtitle, to }) => {
  const theme = COLOR_MAP[color] || COLOR_MAP.indigo;

  const content = (
    <div className="group relative overflow-hidden bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.accent}`} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-1.5">{subtitle}</p>}
        </div>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${theme.icon}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      {to && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600">
          <span>View details</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      )}
    </div>
  );

  if (to) {
    return <Link to={to}>{content}</Link>;
  }

  return content;
};

export default StatsCard;
