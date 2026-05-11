import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, colorClass, loading = false, trend = null }) => {
  if (loading) {
    return (
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 shadow-sm animate-pulse">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-zinc-800"></div>
          <div className="h-4 bg-slate-100 dark:bg-zinc-800 rounded w-1/2"></div>
        </div>
        <div className="h-8 bg-slate-100 dark:bg-zinc-800 rounded w-3/4"></div>
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 shadow-sm hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300">
      <div className="absolute top-0 right-0 p-3 opacity-[0.03] dark:opacity-[0.05] group-hover:scale-110 transition-transform duration-500">
        <Icon size={80} strokeWidth={1.5} />
      </div>
      
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass} shadow-inner`}>
            <Icon className="w-5 h-5" />
          </div>
          {trend && (
            <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
              trend.isPositive 
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' 
                : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
            }`}>
              {trend.isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {trend.value}%
            </div>
          )}
        </div>
        
        <div>
          <p className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-zinc-100 tracking-tight">{value}</h3>
        </div>
      </div>
    </div>
  );
};

export default StatCard;

