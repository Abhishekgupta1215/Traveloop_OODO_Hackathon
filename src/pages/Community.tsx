import React from 'react';
import { Search, Filter, ArrowUpDown, Layers, Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

const Community = () => {
  return (
    <div className="min-h-screen bg-slate-950 pb-24">
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
        <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-travel-blue overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
        </div>
      </header>

      <main className="px-8 mt-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">Community tab Screen</h2>
        
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 items-center mb-12">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search community posts..." 
              className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-travel-blue outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <Layers size={18} /> Group by
            </button>
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <Filter size={18} /> Filter
            </button>
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <ArrowUpDown size={18} /> Sort by
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-12">
          <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Community tab</h3>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* Feed */}
        <div className="space-y-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="shrink-0">
                <div className="w-14 h-14 rounded-full bg-slate-800 border-2 border-travel-blue p-1 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" />
                </div>
              </div>
              
              <div className="flex-1 card group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <button className="text-white/20 hover:text-white transition-colors">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-white italic uppercase tracking-tighter group-hover:text-travel-pink transition-colors">Explorer_{i}</h4>
                  <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Shared an experience • 2h ago</p>
                </div>
                
                <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5 mb-6 min-h-[160px] flex items-center justify-center">
                  <p className="text-white/40 text-sm leading-relaxed text-center italic">
                    Community section where all the users can share their experience about a certain trip or activity. Using the search, groupby or filter and sortby option, the user can narrow down the result that he is looking for...
                  </p>
                </div>
                
                <div className="flex items-center gap-8">
                  <button className="flex items-center gap-2 text-white/40 hover:text-travel-pink transition-colors text-xs font-bold uppercase tracking-widest">
                    <Heart size={18} /> 1.2k
                  </button>
                  <button className="flex items-center gap-2 text-white/40 hover:text-travel-blue transition-colors text-xs font-bold uppercase tracking-widest">
                    <MessageCircle size={18} /> 45
                  </button>
                  <button className="ml-auto text-white/40 hover:text-travel-green transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Community;
