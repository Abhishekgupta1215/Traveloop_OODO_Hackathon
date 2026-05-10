import React, { useState } from 'react';
import { Search, Filter, ArrowUpDown, Layers, Plus, Pencil, Trash2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TripNotes = () => {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('All');
  
  const notes = [
    {
      id: '1',
      title: 'Hotel check-in details - Rome stop',
      content: 'check in after 2pm, room 302, breakfast included (7-10am)',
      metadata: 'Day 3: June 14 2025'
    },
    {
      id: '2',
      title: 'Hotel check-in details - Rome stop',
      content: 'check in after 2pm, room 302, breakfast included (7-10am)',
      metadata: 'Day 3: June 14 2025'
    },
    {
      id: '3',
      title: 'Hotel check-in details - Rome stop',
      content: 'check in after 2pm, room 302, breakfast included (7-10am)',
      metadata: 'Day 3: June 14 2025'
    }
  ];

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
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">Trip notes or journal screen / Screen 13</h2>
        
        {/* Search & Actions (Screen 13) */}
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
          <h3 className="text-4xl font-black italic uppercase tracking-tighter mb-6 text-white">Trip notes</h3>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="card !py-4 !px-6 border-white/10 flex justify-between items-center group cursor-pointer hover:border-travel-blue/50 transition-all w-full max-w-sm">
              <span className="text-sm font-bold text-white italic uppercase tracking-tighter">Trip: Paris & Rome Adventure</span>
              <ChevronDown size={20} className="text-white/20 group-hover:text-travel-blue transition-colors" />
            </div>
            <button className="btn-secondary !py-3 !px-8 text-[10px] font-black uppercase tracking-widest italic border-white/10 hover:border-travel-pink hover:text-travel-pink transition-all">
               + Add Note
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-3 mb-8">
             {['All', 'by Day', 'by stop'].map(filter => (
                <button 
                   key={filter}
                   onClick={() => setActiveFilter(filter)}
                   className={`px-8 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest italic transition-all border ${activeFilter === filter ? 'bg-white/10 border-white/20 text-white' : 'border-white/5 text-white/40 hover:border-white/10'}`}
                >
                   {filter}
                </button>
             ))}
          </div>

          <div className="space-y-6">
             {notes.map((note) => (
                <div key={note.id} className="card group relative hover:border-travel-blue/30 transition-all bg-slate-900/40 border-white/10">
                   <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-black italic uppercase tracking-tighter text-white group-hover:text-travel-blue transition-colors">{note.title}</h4>
                      <div className="flex gap-2">
                         <button className="p-2 text-white/5 hover:text-white transition-colors">
                            <Pencil size={14} />
                         </button>
                         <button className="p-2 text-white/5 hover:text-red-400 transition-colors">
                            <Trash2 size={14} />
                         </button>
                      </div>
                   </div>
                   <p className="text-xs text-white/40 italic leading-relaxed mb-4">{note.content}</p>
                   <p className="text-[10px] font-black uppercase tracking-widest text-white/20 italic">{note.metadata}</p>
                </div>
             ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TripNotes;

