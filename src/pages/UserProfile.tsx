import React from 'react';
import { Settings, Bell, ChevronRight, Calendar, MapPin, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const UserProfile = () => {
  const preplannedTrips = [
    { title: 'Paris Getaway', date: 'Oct 2024', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=400' },
    { title: 'Tokyo Adventure', date: 'Nov 2024', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=400' },
    { title: 'NYC Skyline', date: 'Dec 2024', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=400' }
  ];

  const previousTrips = [
    { title: 'Swiss Alps', date: 'Aug 2024', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=400' },
    { title: 'Dubai Dunes', date: 'Jun 2024', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=400' },
    { title: 'Bali Beaches', date: 'May 2024', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=400' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-white">
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
        <div className="flex gap-4">
          <button className="p-2 rounded-xl glass text-white/40 hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <button className="p-2 rounded-xl glass text-white/40 hover:text-white transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </header>

      <main className="px-8 mt-12 max-w-6xl mx-auto space-y-16">
        {/* Top Profile Section (Screen 7) */}
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-stretch">
          <div className="w-full md:w-1/3 lg:w-1/4 card flex flex-col items-center justify-center py-12 relative overflow-hidden group border-white/10 hover:border-travel-pink/30 transition-all">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-travel-pink to-transparent opacity-20" />
            <div className="w-32 h-32 rounded-full border-4 border-travel-pink p-1 overflow-hidden shadow-2xl shadow-travel-pink/20 mb-6 group-hover:scale-105 transition-transform duration-500">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover rounded-full bg-slate-800" />
            </div>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white">User Profile</h2>
            <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">Image of the User</p>
          </div>

          <div className="flex-1 card border-white/10 hover:border-travel-blue/30 transition-all bg-slate-900/40 p-8 flex flex-col justify-center">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">Abhishek Gupta</h3>
                <p className="text-travel-blue font-bold uppercase tracking-widest text-xs italic">Travel Enthusiast & Explorer</p>
              </div>
              <button className="btn-secondary !py-2 !px-4 text-[10px] font-black uppercase tracking-widest italic border-travel-blue/20 text-travel-blue hover:bg-travel-blue/10">Edit Profile</button>
            </div>
            <div className="space-y-4">
              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                User Details with appropriate option to edit those information.... 
                Passionate about discovering hidden gems across the globe. 
                Expert in budget travel and cultural immersion.
              </p>
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-xl font-black text-white font-outfit uppercase italic tracking-tighter">12</p>
                  <p className="text-[8px] font-black uppercase tracking-widest text-white/20">Planned Trips</p>
                </div>
                <div className="w-px bg-white/5" />
                <div>
                  <p className="text-xl font-black text-white font-outfit uppercase italic tracking-tighter">45</p>
                  <p className="text-[8px] font-black uppercase tracking-widest text-white/20">Saved Places</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preplanned Trips Section */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Preplanned Trips</h3>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {preplannedTrips.map((trip, i) => (
              <div key={i} className="card group p-0 overflow-hidden border-white/10 hover:border-travel-pink/50 transition-all bg-slate-900/40">
                <div className="h-48 overflow-hidden relative">
                  <img src={trip.img} alt={trip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <div className="flex items-center gap-2 text-travel-pink mb-1">
                      <Calendar size={12} />
                      <span className="text-[8px] font-black uppercase tracking-widest italic">{trip.date}</span>
                    </div>
                    <h4 className="text-xl font-black italic text-white uppercase tracking-tighter">{trip.title}</h4>
                  </div>
                </div>
                <div className="p-6 flex justify-between items-center bg-slate-900/60">
                   <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20">3 Destinations</span>
                   <Link to={`/itinerary/${i}`} className="btn-secondary !py-2 !px-6 text-[10px] font-black uppercase tracking-widest italic flex items-center gap-2 group/btn">
                      View <Eye size={12} className="group-hover/btn:text-travel-pink transition-colors" />
                   </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Previous Trips Section */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Previous Trips</h3>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previousTrips.map((trip, i) => (
              <div key={i} className="card group p-0 overflow-hidden border-white/10 hover:border-travel-blue/50 transition-all bg-slate-900/40">
                <div className="h-48 overflow-hidden relative">
                  <img src={trip.img} alt={trip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-40 grayscale group-hover:grayscale-0 transition-all" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <div className="flex items-center gap-2 text-travel-blue mb-1">
                      <Calendar size={12} />
                      <span className="text-[8px] font-black uppercase tracking-widest italic">{trip.date}</span>
                    </div>
                    <h4 className="text-xl font-black italic text-white uppercase tracking-tighter">{trip.title}</h4>
                  </div>
                </div>
                <div className="p-6 flex justify-between items-center bg-slate-900/60">
                   <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20">Completed</span>
                   <Link to={`/itinerary/${i}`} className="btn-secondary !py-2 !px-6 text-[10px] font-black uppercase tracking-widest italic flex items-center gap-2 group/btn">
                      View <Eye size={12} className="group-hover/btn:text-travel-blue transition-colors" />
                   </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default UserProfile;

