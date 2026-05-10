import React from 'react';
import { Search, Filter, ArrowUpDown, Layers, ArrowDown, MapPin, DollarSign, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ItineraryView = () => {
  const { user } = useAuth();
  const itinerary = [
    {
      day: 1,
      activities: [
        { name: 'Colosseum Guided Tour', cost: '$45.00', time: '09:00 AM' },
        { name: 'Roman Forum Walk', cost: '$20.00', time: '12:30 PM' },
        { name: 'Trastevere Food Tour', cost: '$65.00', time: '06:00 PM' }
      ]
    },
    {
      day: 2,
      activities: [
        { name: 'Vatican Museums Visit', cost: '$55.00', time: '08:30 AM' },
        { name: 'St. Peter\'s Basilica', cost: '$0.00', time: '01:30 PM' },
        { name: 'Piazza Navona Evening', cost: '$15.00', time: '08:00 PM' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 pb-24">
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
        <div className="flex items-center gap-4">
          <Link to="/trips" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white mr-4">Back to trips</Link>
          {user ? (
            <Link to="/profile" className="w-10 h-10 rounded-full bg-slate-800 border-2 border-travel-blue overflow-hidden hover:scale-110 transition-transform">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </Link>
          ) : (
            <Link to="/login" className="btn-secondary py-2! px-6! text-xs font-black uppercase tracking-widest italic border-travel-pink/30 text-travel-pink hover:bg-travel-pink hover:text-slate-950 transition-all">
              Log In
            </Link>
          )}
        </div>
      </header>

      <div className="h-[40vh] relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=2000" 
          alt="Rome" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        <div className="absolute bottom-12 left-8 right-8 text-center">
           <div className="flex justify-center items-center gap-3 text-travel-blue mb-4">
              <MapPin size={18} />
              <span className="text-xs font-black uppercase tracking-[0.3em]">Viewing Itinerary</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4 text-white">Rome, Italy</h1>
        </div>
      </div>

      <main className="px-8 mt-16 max-w-5xl mx-auto">
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 items-center mb-12">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search in itinerary..." 
              className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-travel-blue outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none btn-secondary py-4! flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <Layers size={18} /> Group by
            </button>
            <button className="flex-1 md:flex-none btn-secondary py-4! flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <Filter size={18} /> Filter
            </button>
            <button className="flex-1 md:flex-none btn-secondary py-4! flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <ArrowUpDown size={18} /> Sort by
            </button>
          </div>
        </div>

        {/* Table Header */}
        <div className="flex justify-between px-12 mb-8 text-xs font-black uppercase tracking-[0.3em] text-white/20">
          <span>Physical Activity</span>
          <span>Expense</span>
        </div>

        {/* Day-wise Itinerary */}
        <div className="space-y-16">
          {itinerary.map((day) => (
            <div key={day.day} className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5 ml-4" />
              
              <div className="flex items-center gap-6 mb-12 relative z-10">
                <div className="bg-travel-pink text-slate-950 px-6 py-2 rounded-2xl font-black italic uppercase tracking-tighter shadow-lg shadow-travel-pink/20">
                  Day {day.day}
                </div>
                <div className="h-px flex-1 bg-white/5" />
              </div>

              <div className="space-y-12 pl-12">
                {day.activities.map((activity, idx) => (
                  <div key={idx} className="relative">
                    {idx < day.activities.length - 1 && (
                      <div className="absolute -left-8 top-full py-4 w-px flex items-center justify-center">
                        <ArrowDown size={24} className="text-travel-blue opacity-30" />
                      </div>
                    )}
                    
                    <div className="flex flex-col md:flex-row items-center gap-6">
                      <div className="flex-1 w-full card py-6! group hover:border-travel-blue transition-all cursor-pointer">
                        <div className="flex items-center gap-4 mb-2">
                          <Clock size={14} className="text-travel-blue" />
                          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{activity.time}</span>
                        </div>
                        <h4 className="text-xl font-bold text-white italic uppercase tracking-tighter group-hover:text-travel-pink transition-colors">{activity.name}</h4>
                      </div>
                      
                      <div className="card py-6! px-10! min-w-37.5 text-center border-travel-green/20 group hover:border-travel-green transition-all">
                        <span className="text-2xl font-black italic text-travel-green font-mono">{activity.cost}</span>
                      </div>
                    </div>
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

export default ItineraryView;
