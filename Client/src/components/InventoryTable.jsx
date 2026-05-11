import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Inbox, MoreVertical, Filter, Download } from 'lucide-react';
import { useSearch } from '../context/SearchContext';

const HighlightedText = ({ text, highlight }) => {
  if (!highlight || !text) return <span>{text}</span>;
  
  const parts = String(text).split(new RegExp(`(${highlight})`, 'gi'));
  return (
    <span>
      {parts.map((part, i) => 
        part.toLowerCase() === highlight.toLowerCase() ? (
          <mark key={i} className="bg-brand-100 dark:bg-brand-500/30 text-brand-700 dark:text-brand-300 font-semibold rounded-sm px-0.5">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

const InventoryTable = ({ products, loading = false }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { debouncedSearchTerm, clearSearch } = useSearch();

  const filteredProducts = useMemo(() => {
    if (!debouncedSearchTerm.trim()) return products;
    
    const query = debouncedSearchTerm.toLowerCase().trim();
    return products.filter((product) => {
      const nameMatch = product.name.toLowerCase().includes(query);
      const categoryMatch = product.category?.name?.toLowerCase().includes(query);
      const stockMatch = String(product.stock).includes(query);
      const priceMatch = String(product.price).includes(query);
      
      return nameMatch || categoryMatch || stockMatch || priceMatch;
    });
  }, [products, debouncedSearchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts.length]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden flex flex-col h-full animate-pulse">
        <div className="px-8 py-6 border-b border-slate-100 dark:border-zinc-800 flex justify-between items-center">
          <div className="h-6 bg-slate-100 dark:bg-zinc-800 rounded w-1/4"></div>
          <div className="h-6 bg-slate-100 dark:bg-zinc-800 rounded w-1/6"></div>
        </div>
        <div className="p-8 space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-12 bg-slate-100 dark:bg-zinc-800 rounded-xl w-full"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden flex flex-col h-full transition-all duration-300">
      {/* Table Header */}
      <div className="px-8 py-6 border-b border-slate-100 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display font-bold text-slate-900 dark:text-zinc-100 text-xl flex items-center gap-2">
            Inventory Assets
            {debouncedSearchTerm && (
              <span className="text-[10px] font-black uppercase tracking-wider bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 px-2 py-0.5 rounded-full border border-brand-100 dark:border-brand-500/20">
                {filteredProducts.length} Results
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Real-time stock monitoring and asset tracking</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-500 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-xl transition-colors border border-transparent hover:border-slate-200 dark:hover:border-zinc-700">
            <Filter size={18} />
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-xl transition-colors border border-transparent hover:border-slate-200 dark:hover:border-zinc-700">
            <Download size={18} />
          </button>
        </div>
      </div>
      
      {/* Table Content */}
      <div className="overflow-x-auto flex-1 relative custom-scrollbar">
        <table className="w-full text-left text-sm text-slate-600 dark:text-zinc-400 whitespace-nowrap">
          <thead className="bg-slate-50/50 dark:bg-zinc-900/50 text-slate-500 dark:text-zinc-500 uppercase text-[10px] font-black tracking-[0.1em] sticky top-0 z-10 backdrop-blur-sm border-b border-slate-100 dark:border-zinc-800">
            <tr>
              <th className="px-8 py-4">Product Details</th>
              <th className="px-8 py-4">Category</th>
              <th className="px-8 py-4 text-right">Unit Price</th>
              <th className="px-8 py-4 text-right">Stock Level</th>
              <th className="px-8 py-4 text-center">Status</th>
              <th className="px-8 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/50">
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-8 py-24 text-center">
                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="w-20 h-20 bg-slate-50 dark:bg-zinc-800/50 rounded-3xl flex items-center justify-center text-slate-300 dark:text-zinc-700 border border-slate-100 dark:border-zinc-800">
                      <Inbox size={40} />
                    </div>
                    <div>
                      <p className="text-slate-900 dark:text-zinc-100 font-bold text-lg">No inventory found</p>
                      <p className="text-slate-500 dark:text-zinc-400 text-sm mt-1">Try adjusting your search filters.</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedProducts.map((product) => (
                <tr key={product._id} className="group hover:bg-slate-50/80 dark:hover:bg-zinc-800/30 transition-all cursor-default">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-brand-600 dark:text-brand-400 border border-slate-200 dark:border-zinc-700">
                        {product.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-zinc-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                          <HighlightedText text={product.name} highlight={debouncedSearchTerm} />
                        </div>
                        <div className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">UID: {product._id.slice(-8).toUpperCase()}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-zinc-700">
                      <HighlightedText text={product.category?.name || 'Uncategorized'} highlight={debouncedSearchTerm} />
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right font-display font-bold text-slate-900 dark:text-zinc-100">
                    $<HighlightedText text={product.price.toFixed(2)} highlight={debouncedSearchTerm} />
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex flex-col items-end">
                      <span className={`font-black text-base ${product.stock < 20 ? 'text-rose-600' : 'text-slate-900 dark:text-zinc-100'}`}>
                        <HighlightedText text={product.stock} highlight={debouncedSearchTerm} />
                      </span>
                      <div className="w-16 h-1 bg-slate-100 dark:bg-zinc-800 rounded-full mt-1 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${product.stock < 20 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                          style={{ width: `${Math.min(100, (product.stock / 100) * 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {product.stock < 20 ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-500/20">
                        Critical
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20">
                        Optimal
                      </span>
                    )}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 rounded-lg transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-8 py-4 border-t border-slate-100 dark:border-zinc-800 bg-slate-50/30 dark:bg-zinc-900/30 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-500 dark:text-zinc-400">
            Showing <span className="text-slate-900 dark:text-zinc-100">{startIndex + 1}</span> to <span className="text-slate-900 dark:text-zinc-100">{Math.min(startIndex + itemsPerPage, filteredProducts.length)}</span> of <span className="text-slate-900 dark:text-zinc-100">{filteredProducts.length}</span>
          </p>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-xl border border-slate-200 dark:border-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-zinc-800 transition-all shadow-sm"
            >
              <ChevronLeft size={16} />
            </button>
            
            <div className="flex items-center gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => goToPage(i + 1)}
                  className={`w-8 h-8 rounded-xl text-xs font-black transition-all ${
                    currentPage === i + 1
                      ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
                      : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl border border-slate-200 dark:border-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-zinc-800 transition-all shadow-sm"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryTable;

