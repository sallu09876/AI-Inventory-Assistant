import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  X, 
  LayoutDashboard, 
  Box, 
  BarChart3, 
  MessageSquare, 
  Settings, 
  Bell, 
  User,
  Menu,
  Sun,
  Moon,
  Zap
} from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import { useTheme } from '../context/ThemeContext';

const Layout = ({ children }) => {
  const { searchTerm, setSearchTerm, clearSearch } = useSearch();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Box, label: 'Inventory', active: false },
    { icon: BarChart3, label: 'Analytics', active: false },
    { icon: MessageSquare, label: 'AI Assistant', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } fixed left-0 top-0 bottom-0 z-50 bg-white dark:bg-zinc-950 border-r border-slate-200 dark:border-zinc-800 transition-all duration-300 ease-in-out hidden md:flex flex-col`}
      >
        <div className="h-16 flex items-center px-6 gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-600 shadow-lg shadow-brand-500/20 shrink-0">
            <Package className="w-5 h-5 text-white" />
          </div>
          {isSidebarOpen && (
            <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
              AI Inventory Assistant
            </span>
          )}
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                item.active 
                  ? 'bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold' 
                  : 'text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900 hover:text-slate-900 dark:hover:text-zinc-100'
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 transition-colors ${
                item.active ? 'text-brand-600 dark:text-brand-400' : 'group-hover:text-brand-500'
              }`} />
              {isSidebarOpen && <span className="text-sm">{item.label}</span>}
              {item.active && isSidebarOpen && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(79,70,229,0.6)]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-zinc-800">
          <div className={`flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-zinc-900/50 ${!isSidebarOpen && 'justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-bold truncate">Super Admin</p>
                <p className="text-[10px] text-slate-500 truncate">SaaS Pro Plan</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'}`}>
        {/* Top Header */}
        <header className="h-16 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-slate-200 dark:border-zinc-800 sticky top-0 z-30 flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900 text-slate-500 hidden md:block transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="md:hidden flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="relative group hidden sm:block">
              <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${searchTerm ? 'text-brand-500' : 'text-slate-400'}`} />
              <input 
                type="text" 
                placeholder="Search resources..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-10 py-2 bg-slate-100 dark:bg-zinc-900 border border-transparent rounded-xl text-sm focus:border-brand-500/50 focus:bg-white dark:focus:bg-zinc-950 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none w-64 md:w-80 dark:text-zinc-100"
              />
              {searchTerm && (
                <button 
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800 transition-all"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800 relative transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-900"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-zinc-800 mx-1 hidden sm:block"></div>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-lg shadow-brand-500/25 transition-all active:scale-95">
              <Zap className="w-4 h-4 fill-white" />
              <span className="hidden md:inline">Upgrade</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 md:p-8 max-w-[1600px] w-full mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
