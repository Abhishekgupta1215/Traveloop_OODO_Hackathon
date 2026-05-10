import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search as SearchIcon, Filter, ArrowUpDown, Layers, Star, Plus, Globe, MapPin, TrendingUp, DollarSign, Clock } from 'lucide-react';

const Search = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'cities' | 'activities'>('cities');

  const cities = [
    { name: 'Paris', country: 'France', costIndex: '$$$', popularity: '98%', region: 'Europe', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop' },
    { name: 'Tokyo', country: 'Japan', costIndex: '$$$', popularity: '95%', region: 'Asia', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop' },
    { name: 'Rome', country: 'Italy', costIndex: '$$', popularity: '96%', region: 'Europe', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=300&fit=crop' },
    { name: 'Bali', country: 'Indonesia', costIndex: '$', popularity: '92%', region: 'Asia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop' },
    { name: 'New York', country: 'USA', costIndex: '$$$$', popularity: '97%', region: 'Americas', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop' },
  ];

  const activities = [
    { name: 'Eiffel Tower Dinner', type: 'Food & Dining', cost: '$120', duration: '3h', rating: 4.9, img: 'https://images.unsplash.com/photo-1550133730-695473e544be?w=400&h=300&fit=crop' },
    { name: 'Shibuya Crossing Walk', type: 'Sightseeing', cost: '$0', duration: '1h', rating: 4.7, img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400&h=300&fit=crop' },
    { name: 'Vatican Museum Tour', type: 'Culture', cost: '$55', duration: '4h', rating: 4.8, img: 'https://images.unsplash.com/photo-1525874684015-58379d421a52?w=400&h=300&fit=crop' },
    { name: 'Surfing in Canggu', type: 'Adventure', cost: '$30', duration: '2h', rating: 4.6, img: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400&h=300&fit=crop' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pb-24">
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 glass px-4 py-2 rounded-full border-white/10">
            <Globe size={18} className="text-travel-blue" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Discovery Hub</span>
          </div>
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
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">Explore Destinations</h2>
            <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Find cities and things to do</p>
          </div>
          
          <div className="flex bg-slate-900 p-1 rounded-2xl border border-white/5">
            <button 
              onClick={() => setActiveTab('cities')}
              className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'cities' ? 'bg-travel-pink text-slate-950 shadow-lg' : 'text-white/40 hover:text-white'}`}
            >
              Cities
            </button>
            <button 
              onClick={() => setActiveTab('activities')}
              className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'activities' ? 'bg-travel-blue text-slate-950 shadow-lg' : 'text-white/40 hover:text-white'}`}
            >
              Activities
            </button>
          </div>
        </div>
        
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 items-center mb-12">
          <div className="relative flex-1 w-full">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder={`Search for ${activeTab}...`}
              className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-travel-blue outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <Filter size={18} /> {activeTab === 'cities' ? 'Region' : 'Type'}
            </button>
            <button className="flex-1 md:flex-none btn-secondary !py-4 flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
              <ArrowUpDown size={18} /> {activeTab === 'cities' ? 'Popularity' : 'Cost'}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {activeTab === 'cities' ? (
            cities.map((city, i) => (
              <div key={i} className="card group hover:border-travel-pink/50 transition-all duration-500 flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-40 h-40 rounded-2xl bg-slate-800 overflow-hidden shrink-0 relative">
                  <img src={city.img} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-2 right-2 bg-travel-pink text-slate-950 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                    {city.region}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2 justify-center md:justify-start">
                    <h4 className="text-2xl font-black text-white uppercase tracking-tighter italic">{city.name}</h4>
                    <span className="text-white/20 font-bold uppercase tracking-widest text-[10px]">{city.country}</span>
                  </div>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
                    <div className="flex items-center gap-1.5 text-travel-green">
                      <DollarSign size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{city.costIndex} Index</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-travel-blue">
                      <TrendingUp size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{city.popularity} Popularity</span>
                    </div>
                  </div>
                  <p className="text-white/40 text-xs italic line-clamp-2">Experience the unique blend of culture and modernity in {city.name}. Perfect for your next {city.region} adventure.</p>
                </div>
                <button className="btn-primary !px-8 !py-4 rounded-2xl hover:scale-105 active:scale-95 transition-all text-xs font-black uppercase tracking-widest shadow-xl shadow-travel-pink/20">
                  Add to Trip
                </button>
              </div>
            ))
          ) : (
            activities.map((act, i) => (
              <div key={i} className="card group hover:border-travel-blue/50 transition-all duration-500 flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-40 h-40 rounded-2xl bg-slate-800 overflow-hidden shrink-0 relative">
                  <img src={act.img} alt={act.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 text-travel-yellow">
                    <Star size={10} fill="currentColor" />
                    <span className="text-[10px] font-bold">{act.rating}</span>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter italic group-hover:text-travel-blue transition-colors">{act.name}</h4>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
                    <div className="flex items-center gap-1.5 text-white/40">
                      <Layers size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{act.type}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white/40">
                      <Clock size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{act.duration}</span>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm italic">"Experience the best of {act.type} with our curated {act.name} tour. Book now for an unforgettable memory."</p>
                </div>
                <div className="flex flex-col items-center gap-4 min-w-[140px]">
                  <p className="text-3xl font-black italic text-travel-green font-mono">{act.cost}</p>
                  <button className="btn-secondary !p-4 rounded-full hover:scale-110 transition-transform bg-travel-blue/10 text-travel-blue border-travel-blue/20">
                    <Plus size={24} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Search;
