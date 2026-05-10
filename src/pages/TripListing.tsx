import React from 'react';
import { Search, Filter, ArrowUpDown, Layers, MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TripListing = () => {
  const { user } = useAuth();
  const sections = [
    { title: 'Ongoing', count: 1 },
    { title: 'Up-coming', count: 2 },
    { title: 'Completed', count: 4 }
  ];

  const tripImages = [
    'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1503152394-c571994fd383?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=400'
  ];

  return (
    <div className="min-h-screen bg-slate-950 pb-24">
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

      <main className="px-8 mt-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">My Journeys</h2>
        
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 items-center mb-12">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search trips..." 
              className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-travel-blue outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <Layers size={18} /> Group
            </button>
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <Filter size={18} /> Filter
            </button>
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <ArrowUpDown size={18} /> Sort
            </button>
          </div>
        </div>

        {/* Trip Categories */}
        <div className="space-y-12">
          {sections.map((section, sIdx) => (
            <div key={section.title}>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-xl font-bold text-white font-outfit uppercase tracking-widest italic">{section.title}</h3>
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs font-bold text-white/20 uppercase tracking-widest">{section.count} Trips</span>
              </div>
              
              <div className="space-y-6">
                {[...Array(section.count)].map((_, i) => (
                  <div key={i} className="card group hover:border-travel-blue/50 transition-all duration-500 flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-48 h-32 rounded-2xl bg-slate-800 overflow-hidden relative">
                      <img 
                        src={tripImages[(sIdx * 3 + i) % tripImages.length]} 
                        alt="Trip" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-slate-950/20" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-2xl font-black uppercase tracking-tighter italic text-white mb-2 group-hover:text-travel-pink transition-colors">Short Over View of the Trip</h4>
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
                        <span className="flex items-center gap-1"><MapPin size={12} className="text-travel-blue" /> 4 Cities</span>
                        <span className="flex items-center gap-1"><Calendar size={12} className="text-travel-green" /> 12 Days</span>
                        <span className="flex items-center gap-1 text-travel-pink">Ongoing</span>
                      </div>
                    </div>
                    <Link 
                      to={`/itinerary/${i}`} 
                      className="p-4 rounded-2xl bg-slate-900 border border-white/5 text-white/20 group-hover:text-travel-pink group-hover:border-travel-pink/50 transition-all"
                    >
                      <ChevronRight size={24} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TripListing;
