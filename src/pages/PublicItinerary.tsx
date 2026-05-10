import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2, Copy, Globe, MapPin, Calendar, Clock, DollarSign, ChevronLeft } from 'lucide-react';

const PublicItinerary = () => {
  const { id } = useParams();

  const tripData = {
    name: "Summer in Switzerland",
    author: "Elena Rodriguez",
    dates: "July 12 - July 20, 2025",
    cities: ["Interlaken", "Lucerne", "Zermatt"],
    totalCost: "$2,450",
    days: [
      {
        day: 1,
        location: "Interlaken",
        activities: [
          { name: "Tandem Paragliding", time: "10:00 AM", cost: "$180" },
          { name: "Harder Kulm Sunset", time: "06:30 PM", cost: "$40" }
        ]
      },
      {
        day: 2,
        location: "Interlaken",
        activities: [
          { name: "Lake Brienz Boat Trip", time: "11:00 AM", cost: "$35" },
          { name: "Traditional Fondue Dinner", time: "08:00 PM", cost: "$65" }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-32 text-white">
      {/* Public Banner */}
      <div className="h-[40vh] relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1531210483974-4f8c1f33fd35?auto=format&fit=crop&q=80&w=2000" 
          alt="Switzerland" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        <div className="absolute top-8 left-8 right-8 flex justify-between items-center">
          <Link to="/" className="p-3 rounded-full glass hover:bg-white/20 transition-all">
            <ChevronLeft size={24} />
          </Link>
          <div className="flex gap-3">
             <button className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/20 transition-all text-xs font-black uppercase tracking-widest">
                <Share2 size={16} /> Share
             </button>
             <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-travel-pink text-slate-950 hover:scale-105 active:scale-95 transition-all text-xs font-black uppercase tracking-widest">
                <Copy size={16} /> Copy Trip
             </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-8 right-8">
           <div className="flex items-center gap-3 text-travel-blue mb-4">
              <Globe size={18} />
              <span className="text-xs font-black uppercase tracking-[0.3em]">Public Itinerary</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4">{tripData.name}</h1>
           <div className="flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" alt="Author" />
                 </div>
                 <span className="text-xs font-bold text-white/60">by {tripData.author}</span>
              </div>
              <div className="h-4 w-px bg-white/10 hidden md:block" />
              <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
                 <Calendar size={14} /> {tripData.dates}
              </div>
              <div className="flex items-center gap-2 text-travel-green text-xs font-black uppercase tracking-widest italic">
                 <DollarSign size={14} /> Est. {tripData.totalCost}
              </div>
           </div>
        </div>
      </div>

      <main className="px-8 mt-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-16">
            {tripData.days.map((day) => (
              <div key={day.day} className="relative">
                <div className="flex items-center gap-6 mb-10">
                   <div className="bg-travel-blue text-slate-950 px-8 py-3 rounded-2xl font-black italic uppercase tracking-tighter text-xl">
                      Day {day.day}
                   </div>
                   <div className="flex items-center gap-2 text-white/20">
                      <MapPin size={18} />
                      <span className="text-sm font-bold uppercase tracking-widest">{day.location}</span>
                   </div>
                   <div className="h-px flex-1 bg-white/5" />
                </div>

                <div className="space-y-6 pl-4 border-l-2 border-white/5">
                  {day.activities.map((act, i) => (
                    <div key={i} className="card group hover:border-travel-blue/30 transition-all flex items-center justify-between">
                       <div className="flex items-center gap-6">
                          <div className="p-4 rounded-2xl bg-slate-900 group-hover:bg-travel-blue/10 transition-colors">
                             <Clock size={20} className="text-travel-blue" />
                          </div>
                          <div>
                             <h4 className="text-lg font-bold text-white italic uppercase tracking-tighter mb-1">{act.name}</h4>
                             <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{act.time}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-lg font-black italic text-travel-green font-mono">{act.cost}</p>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
             <div className="card bg-travel-blue/5 border-travel-blue/20">
                <h3 className="text-xs font-black uppercase tracking-widest mb-6 italic">Trip Highlights</h3>
                <div className="space-y-4">
                   {tripData.cities.map(city => (
                      <div key={city} className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-travel-blue" />
                         <span className="text-sm font-bold text-white/80 uppercase tracking-widest">{city}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="card bg-travel-pink/5 border-travel-pink/20">
                <h3 className="text-xs font-black uppercase tracking-widest mb-4 italic">Planning this?</h3>
                <p className="text-xs text-white/40 italic leading-relaxed mb-6">
                   This itinerary has been optimized for a balance of adventure and relaxation. Copy it to your account to start customizing it for your own journey.
                </p>
                <button className="w-full btn-primary !py-4 text-xs font-black uppercase tracking-widest italic shadow-xl shadow-travel-pink/20">
                   Copy to My Trips
                </button>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PublicItinerary;
