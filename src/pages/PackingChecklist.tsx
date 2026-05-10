import React, { useState } from 'react';
import { Search, Filter, ArrowUpDown, Layers, Check, Plus, RotateCcw, Share2, ChevronDown, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PackingChecklist = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([
    { id: 1, text: 'Passport', packed: true, category: 'Documents' },
    { id: 2, text: 'Flight Tickets (printed)', packed: true, category: 'Documents' },
    { id: 3, text: 'Travel Insurance', packed: false, category: 'Documents' },
    { id: 4, text: 'hotel booking confirmation', packed: false, category: 'Documents' },
    { id: 5, text: 'Casual Shirts', packed: true, category: 'Clothing' },
    { id: 6, text: 'Trousers / jeans', packed: false, category: 'Clothing' },
    { id: 7, text: 'Comfortable waking shoes', packed: false, category: 'Clothing' },
    { id: 8, text: 'light jacket / windbreaker', packed: false, category: 'Clothing' },
    { id: 9, text: 'Phone charger', packed: true, category: 'Electronics' },
    { id: 10, text: 'Universal power adapter', packed: false, category: 'Electronics' },
    { id: 11, text: 'Earphone / headphones', packed: false, category: 'Electronics' },
  ]);

  const toggleItem = (id: number) => {
    setItems(items.map(item => item.id === id ? { ...item, packed: !item.packed } : item));
  };

  const categories = ['Documents', 'Clothing', 'Electronics'];
  const packedCount = items.filter(i => i.packed).length;
  const totalCount = items.length;

  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-white">
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
        <div className="flex items-center gap-4">
          {user ? (
            <Link to="/profile" className="w-10 h-10 rounded-full bg-slate-800 border-2 border-travel-blue overflow-hidden hover:scale-110 transition-transform">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </Link>
          ) : (
            <Link to="/login" className="btn-secondary !py-2 !px-6 text-xs font-black uppercase tracking-widest italic border-travel-pink/30 text-travel-pink hover:bg-travel-pink hover:text-slate-950 transition-all">
              Log In
            </Link>
          )}
        </div>
      </header>

      <main className="px-8 mt-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">Packing Checklist / Screen 11</h2>
        
        {/* Search & Actions (Screen 11) */}
        <div className="flex flex-col md:flex-row gap-4 items-center mb-8">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search bar ......" 
              className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-travel-blue outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider px-6">
              <Layers size={18} /> Group by
            </button>
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider px-6">
              <Filter size={18} /> Filter
            </button>
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider px-6">
              <ArrowUpDown size={18} /> Sort by...
            </button>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4">Packing checklist</h3>
          
          <div className="card !py-4 !px-6 border-white/10 mb-6 flex justify-between items-center group cursor-pointer hover:border-travel-blue/50 transition-all max-w-sm">
            <span className="text-sm font-bold text-white italic uppercase tracking-tighter">Trip: Paris & Rome Adventure</span>
            <ChevronDown size={20} className="text-white/20 group-hover:text-travel-blue transition-colors" />
          </div>

          <div className="space-y-4 mb-12">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Progress: {packedCount}/{totalCount} items packed</p>
            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-travel-pink transition-all duration-1000"
                style={{ width: `${(packedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-12 mb-16">
            {categories.map((cat) => {
              const catItems = items.filter(i => i.category === cat);
              const catPacked = catItems.filter(i => i.packed).length;
              
              return (
                <div key={cat}>
                  <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-2">
                    <h4 className="text-xs font-black italic uppercase tracking-tighter text-white">{cat}</h4>
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
                      {catPacked}/{catItems.length}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    {catItems.map((item) => (
                      <div 
                        key={item.id} 
                        onClick={() => toggleItem(item.id)}
                        className="flex items-center gap-4 cursor-pointer group"
                      >
                        <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${item.packed ? 'bg-travel-pink border-travel-pink' : 'border-white/10 group-hover:border-white/30'}`}>
                          {item.packed && <Check size={14} className="text-slate-950 stroke-[4px]" />}
                        </div>
                        <span className={`text-xs font-bold uppercase tracking-widest transition-all ${item.packed ? 'text-white/20' : 'text-white/80'}`}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="btn-secondary !py-4 flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] font-black italic border-white/10">
              <Plus size={16} /> + add item to checklist
            </button>
            <button className="btn-secondary !py-4 flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] font-black italic border-white/10">
               Reset all
            </button>
            <button className="btn-secondary !py-4 flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] font-black italic border-white/10">
               Share Checklist
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PackingChecklist;

