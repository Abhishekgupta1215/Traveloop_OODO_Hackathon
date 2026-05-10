import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Layers, 
  Plus, 
  MapPin, 
  Calendar, 
  ChevronRight,
  MoreVertical
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-slate-950 pb-32">
      {/* Header / Brand */}
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-2xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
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

      {/* Banner Image (Screen 3) */}
      <section className="px-8 mt-6">
        <div className="relative h-64 md:h-80 w-full rounded-3xl overflow-hidden group shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2073" 
            alt="Travel Banner" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-8 left-8">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-2 font-outfit uppercase italic tracking-tighter">Explore The World</h2>
            <p className="text-travel-blue font-medium tracking-widest uppercase text-xs">Your next adventure starts here</p>
          </div>
        </div>
      </section>

      {/* Search & Actions Bar */}
      <section className="px-8 mt-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
          <input 
            type="text" 
            placeholder="Search for destinations..." 
            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-travel-pink/50 outline-none transition-all"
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
      </section>

      {/* Top Regional Selections */}
      <section className="px-8 mt-12">
        <div className="flex justify-between items-end mb-6 px-2">
          <h3 className="text-xl font-bold text-white font-outfit">Top Regional Selections</h3>
          <button className="text-travel-pink text-xs uppercase font-bold tracking-widest hover:underline">View All</button>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {[
            { name: 'Europe', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop' },
            { name: 'Asia', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop' },
            { name: 'Americas', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop' },
            { name: 'Oceania', img: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&h=300&fit=crop' },
            { name: 'Africa', img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=300&fit=crop' }
          ].map((region, i) => (
            <div key={i} className="min-w-[160px] h-40 rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg shadow-black/20">
              <img src={region.img} alt={region.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
              <div className="absolute inset-x-0 bottom-4 text-center">
                <span className="text-white font-bold tracking-widest text-sm uppercase">{region.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Previous Trips */}
      <section className="px-8 mt-12">
        <h3 className="text-xl font-bold text-white font-outfit mb-6 px-2">Previous Trips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: 'Swiss Alps Expedition', date: 'Dec 12 - Dec 20, 2024', stops: 4 },
            { name: 'Kyoto Cultural Tour', date: 'Nov 05 - Nov 15, 2024', stops: 6 },
            { name: 'Dubai Luxury Stay', date: 'Oct 20 - Oct 25, 2024', stops: 2 }
          ].map((trip, i) => (
            <div key={i} className="card group hover:bg-slate-900/80 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-2xl bg-travel-blue/10 text-travel-blue">
                  <MapPin size={24} />
                </div>
                <button className="text-white/20 hover:text-white transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>
              <h4 className="text-xl font-bold mb-2 group-hover:text-travel-pink transition-colors">{trip.name}</h4>
              <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-widest mb-6">
                <Calendar size={12} /> {trip.date}
                <span className="mx-1">•</span>
                <span>{trip.stops} Stops</span>
              </div>
              <Link to={`/itinerary/${i}`} className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-travel-blue group-hover:translate-x-2 transition-transform">
                View Details <ChevronRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Action Button */}
      <Link 
        to="/create-trip" 
        className="fixed bottom-32 right-8 z-50 btn-primary flex items-center gap-2 !px-8 !py-5 shadow-2xl hover:-translate-y-2 transition-all group"
      >
        <div className="bg-slate-950 text-travel-pink rounded-full p-1 group-hover:rotate-90 transition-transform">
          <Plus size={20} />
        </div>
        <span className="font-black uppercase tracking-tighter text-lg italic">Plan a trip</span>
      </Link>
    </div>
  );
};

export default Dashboard;
