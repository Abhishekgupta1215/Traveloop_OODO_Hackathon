import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, ArrowUpDown, Layers, Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

const Community = () => {
  const { user } = useAuth();
  
  const posts = [
    { id: 1, user: 'Traveler_Jade', time: '2h ago', text: 'Watching the sunset over the Amalfi Coast was truly a spiritual experience. Highly recommend the lemon groves tour!', img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=400' },
    { id: 2, user: 'Alpine_Sam', time: '5h ago', text: 'Found this hidden cabin in the Swiss Alps. Waking up to this view every morning is a dream.', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=400' },
    { id: 3, user: 'Urban_Elena', time: '1d ago', text: 'Tokyo nights are something else. The neon lights and hidden ramen shops are just incredible.', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=400' },
    { id: 4, user: 'Desert_Omar', time: '2d ago', text: 'Camel trekking in the Sahara under the stars. One of the most challenging but rewarding trips ever.', img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=400' }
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

      <main className="px-8 mt-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">Community Feed</h2>
        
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

        {/* Feed */}
        <div className="space-y-12">
          {posts.map((post, i) => (
            <div key={post.id} className="flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="shrink-0 hidden sm:block">
                <div className="w-14 h-14 rounded-full bg-slate-800 border-2 border-travel-blue p-1 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user}`} alt="User" />
                </div>
              </div>
              
              <div className="flex-1 card group relative overflow-hidden !p-0">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white italic uppercase tracking-tighter group-hover:text-travel-pink transition-colors">{post.user}</h4>
                      <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Shared an experience • {post.time}</p>
                    </div>
                    <button className="text-white/20 hover:text-white transition-colors">
                      <MoreHorizontal size={20} />
                    </button>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mb-6 italic">"{post.text}"</p>
                </div>
                
                <div className="h-64 w-full overflow-hidden border-y border-white/5">
                  <img src={post.img} alt="Experience" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                
                <div className="p-6 flex items-center gap-8">
                  <button className="flex items-center gap-2 text-white/40 hover:text-travel-pink transition-colors text-xs font-bold uppercase tracking-widest">
                    <Heart size={18} /> {i + 1}.{i}k
                  </button>
                  <button className="flex items-center gap-2 text-white/40 hover:text-travel-blue transition-colors text-xs font-bold uppercase tracking-widest">
                    <MessageCircle size={18} /> {i * 12 + 5}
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
