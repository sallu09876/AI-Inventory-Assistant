import { useEffect, useState } from 'react';
import { Package, AlertTriangle, DollarSign, TrendingUp, AlertCircle, RefreshCcw, Calendar, ArrowRight } from 'lucide-react';
import StatCard from '../components/StatCard';
import InventoryTable from '../components/InventoryTable';
import ChatPanel from '../components/ChatPanel';
import { getProducts, getInventorySummary } from '../services/api';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [productsRes, summaryRes] = await Promise.all([
        getProducts(),
        getInventorySummary()
      ]);
      setProducts(productsRes.data.data);
      setSummary(summaryRes.data.data);
    } catch (err) {
      console.error("Error fetching dashboard data", err);
      setError(true);
      toast.error("Failed to load inventory data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
    fetchData();
  }, []);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] w-full bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-12 text-center shadow-xl">
        <div className="w-20 h-20 bg-rose-100 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-2xl flex items-center justify-center mb-6 rotate-3">
          <AlertCircle size={40} />
        </div>
        <h2 className="text-3xl font-display font-bold text-zinc-900 dark:text-zinc-100 mb-3">System Connection Interrupted</h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-md mx-auto leading-relaxed">
          The inventory data stream is currently unavailable. This could be due to maintenance or a connectivity issue.
        </p>
        <button 
          onClick={fetchData}
          className="inline-flex items-center gap-2 px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-2xl transition-all font-bold shadow-lg shadow-brand-500/25 active:scale-95"
        >
          <RefreshCcw size={20} className={loading ? "animate-spin" : ""} />
          Reconnect System
        </button>
      </div>
    );
  }

  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="flex flex-col w-full gap-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 font-bold text-xs uppercase tracking-[0.2em] mb-2">
            <div className="w-4 h-1 bg-brand-600 rounded-full"></div>
            Management Overview
          </div>
          <h1 className="text-4xl font-display font-black text-slate-900 dark:text-white tracking-tight">
            Dashboard
          </h1>
          <div className="flex items-center gap-2 mt-2 text-slate-500 dark:text-zinc-400 text-sm">
            <Calendar size={14} />
            {currentDate}
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors">
            Export Report
          </button>
          <button 
            onClick={fetchData}
            className="p-2.5 bg-brand-600 text-white rounded-xl hover:bg-brand-700 shadow-lg shadow-brand-500/20 transition-all active:scale-95"
            title="Refresh Data"
          >
            <RefreshCcw size={18} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <StatCard 
          title="Total Products" 
          value={summary?.totalProducts || 0} 
          icon={Package} 
          colorClass="bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" 
          loading={loading}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard 
          title="Low Stock" 
          value={summary?.lowStockCount || 0} 
          icon={AlertTriangle} 
          colorClass="bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400" 
          loading={loading}
          trend={{ value: 5, isPositive: false }}
        />
        <StatCard 
          title="Inventory Value" 
          value={`$${summary?.totalInventoryValue?.toLocaleString() || 0}`} 
          icon={DollarSign} 
          colorClass="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
          loading={loading}
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard 
          title="Categories" 
          value={summary?.categoryCount || 0} 
          icon={TrendingUp} 
          colorClass="bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" 
          loading={loading}
          trend={{ value: 2, isPositive: true }}
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        <div className="xl:col-span-2 flex flex-col">
          <InventoryTable products={products} loading={loading} />
        </div>
        <div className="flex flex-col sticky top-24">
          <ChatPanel />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

