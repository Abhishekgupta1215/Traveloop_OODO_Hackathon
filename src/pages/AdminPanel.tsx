import React from 'react';
import { Search, Filter, ArrowUpDown, Layers, Users, Globe, Activity, BarChart3, PieChart, TrendingUp, UserPlus, Star, Shield, MapPin, MoreVertical, ExternalLink } from 'lucide-react';

const AdminPanel = () => {
  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-white">
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
        <div className="flex items-center gap-4 bg-red-500/10 text-red-500 px-4 py-2 rounded-full border border-red-500/20">
          <Shield size={18} />
          <span className="text-[10px] font-black uppercase tracking-widest">Admin Access</span>
        </div>
      </header>

      <main className="px-8 mt-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">Admin Panel Screen / Screen 12</h2>
        
        {/* Search & Actions (Screen 12) */}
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

        {/* Analytics Tabs (Wireframe row) */}
        <div className="flex flex-wrap gap-4 mb-12">
          {[
            { label: 'Manage Users', icon: <Users size={16} /> },
            { label: 'Popular cities', icon: <Globe size={16} /> },
            { label: 'Popular Activites', icon: <Star size={16} /> },
            { label: 'User Trends and Analytics', icon: <TrendingUp size={16} /> },
          ].map((tab, i) => (
            <button key={i} className={`btn-secondary !py-3 !px-6 text-[10px] font-black uppercase tracking-widest italic flex items-center gap-2 ${i === 0 ? 'bg-white/5 border-white/20' : 'border-white/5 opacity-40 hover:opacity-100'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Card (Matching the large white dashboard in wireframe) */}
          <div className="lg:col-span-2 card bg-slate-100 p-12 rounded-[60px] border-none shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 text-slate-300">
                <PieChart size={120} className="text-travel-blue opacity-50" />
             </div>
             
             <div className="space-y-12">
                <div className="flex items-center gap-8">
                   <div className="space-y-6 flex-1">
                      {[
                        { name: 'Alex Rivera', status: 'Active', seed: 'Felix' },
                        { name: 'Sarah Chen', status: 'Away', seed: 'Aneka' },
                        { name: 'Marcus Bell', status: 'Active', seed: 'Jasper' },
                        { name: 'Elena Rodriguez', status: 'Offline', seed: 'Elena' }
                      ].map((user, i) => (
                         <div key={i} className="flex items-center gap-4 group/user cursor-pointer">
                            <div className="w-10 h-10 rounded-full border-2 border-white/10 group-hover/user:border-travel-blue transition-colors overflow-hidden">
                               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.seed}`} alt={user.name} />
                            </div>
                            <div className="flex-1">
                               <div className="h-4 bg-slate-200 rounded-full w-32 mb-1 flex items-center px-2 overflow-hidden">
                                  <span className="text-[8px] font-black uppercase text-slate-900">{user.name}</span>
                               </div>
                               <div className="flex items-center gap-1">
                                  <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-travel-green' : user.status === 'Away' ? 'bg-travel-yellow' : 'bg-slate-400'}`} />
                                  <span className="text-[6px] font-black uppercase tracking-widest text-slate-400">{user.status}</span>
                               </div>
                            </div>
                         </div>
                      ))}
                   </div>
                   <div className="w-48 h-48 rounded-full border-[24px] border-travel-blue border-r-travel-green relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                         <span className="text-slate-900 font-black italic text-xl">75%</span>
                      </div>
                   </div>
                </div>

                <div className="h-48 w-full bg-slate-200/50 rounded-3xl relative overflow-hidden p-8 flex items-end gap-2">
                   {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                      <div key={i} className="flex-1 bg-travel-pink/40 rounded-t-lg transition-all hover:bg-travel-pink" style={{ height: `${h}%` }} />
                   ))}
                   <div className="absolute inset-x-0 bottom-0 h-px bg-slate-300" />
                   {/* Abstract line chart path */}
                   <svg className="absolute inset-0 w-full h-full text-red-400 opacity-60" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <path d="M0,80 Q15,40 30,60 T60,20 T100,40" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="0" cy="80" r="2" fill="currentColor" />
                      <circle cx="30" cy="60" r="2" fill="currentColor" />
                      <circle cx="60" cy="20" r="2" fill="currentColor" />
                      <circle cx="100" cy="40" r="2" fill="currentColor" />
                   </svg>
                </div>

                <div className="grid grid-cols-2 gap-8">
                   <div className="h-32 bg-orange-400/20 rounded-3xl p-6 flex flex-col justify-end">
                      <div className="h-4 bg-orange-400 rounded-full w-1/2 mb-2" />
                      <div className="h-12 bg-orange-400 rounded-2xl w-full" />
                   </div>
                   <div className="h-32 bg-slate-200/50 rounded-3xl p-6 flex flex-col justify-end gap-2">
                      <div className="h-2 bg-slate-300 rounded-full w-full" />
                      <div className="h-2 bg-slate-300 rounded-full w-full" />
                      <div className="h-2 bg-slate-300 rounded-full w-full" />
                      <div className="h-2 bg-slate-300 rounded-full w-full" />
                   </div>
                </div>
             </div>
          </div>

          {/* Right Panel Info (From Wireframe) */}
          <div className="space-y-6">
             <div className="card border-white/5 bg-slate-900/40 p-8">
                <div className="space-y-8">
                   <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-travel-blue mb-2">Manage User Section:</h4>
                      <p className="text-[10px] text-white/40 leading-relaxed">
                         This Section is responsible for the managing the users and their actions. This section will the admin the access to view all the trips made by the user. Also other functionalities are welcome....
                      </p>
                   </div>
                   <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-travel-green mb-2">Popular cities:</h4>
                      <p className="text-[10px] text-white/40 leading-relaxed">
                         Lists all the popular cities where the users are visiting based on the current user trends.
                      </p>
                   </div>
                   <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-travel-pink mb-2">Popular Activites:</h4>
                      <p className="text-[10px] text-white/40 leading-relaxed">
                         List all the popular activites that the users are doing based on the current user trend data.
                      </p>
                   </div>
                   <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-travel-yellow mb-2">User trends and Analytics:</h4>
                      <p className="text-[10px] text-white/40 leading-relaxed">
                         This section will major focus on the providing analysis accross various points and give useful information to the user.
                      </p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </main>

    </div>
  );
};

export default AdminPanel;
