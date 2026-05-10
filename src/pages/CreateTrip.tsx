import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ArrowLeft, Save, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const CreateTrip: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('trips')
        .insert({
          user_id: user.id,
          title: `Trip to ${formData.destination}`,
          destination: formData.destination,
          start_date: formData.startDate,
          end_date: formData.endDate,
          budget: parseFloat(formData.budget) || 0
        });

      if (error) throw error;
      navigate('/');
    } catch (error: any) {
      alert(error.message || 'Failed to save trip');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      <header className="px-8 py-6 flex items-center glass sticky top-0 z-40">
        <Link to="/" className="mr-6 text-white/60 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-bold uppercase tracking-widest text-travel-pink">Traveloop</h1>
      </header>

      <main className="px-8 mt-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">Plan a new trip</h2>
        
        <div className="card mb-12">
          <form className="space-y-6" onSubmit={handleSave}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-center gap-4">
                <label className="text-sm font-bold uppercase tracking-widest text-white/60 min-w-[120px]">Select a Place:</label>
                <div className="relative flex-1">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input 
                    type="text" 
                    name="destination"
                    value={formData.destination}
                    onChange={handleInputChange}
                    placeholder="Where to?"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:border-travel-blue outline-none"
                    required
                  />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm font-bold uppercase tracking-widest text-white/60 min-w-[120px]">Budget ($):</label>
                <input 
                  type="number" 
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  placeholder="Estimated budget"
                  className="flex-1 bg-slate-900 border border-white/10 rounded-xl py-3 px-4 focus:border-travel-blue outline-none"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm font-bold uppercase tracking-widest text-white/60 min-w-[120px]">Start Date:</label>
                <input 
                  type="date" 
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className="flex-1 bg-slate-900 border border-white/10 rounded-xl py-3 px-4 focus:border-travel-blue outline-none [color-scheme:dark]"
                  required
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm font-bold uppercase tracking-widest text-white/60 min-w-[120px]">End Date:</label>
                <input 
                  type="date" 
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  className="flex-1 bg-slate-900 border border-white/10 rounded-xl py-3 px-4 focus:border-travel-blue outline-none [color-scheme:dark]"
                  required
                />
              </div>
            </div>
            
            <div className="pt-6 border-t border-white/5 flex justify-end">
              <button 
                type="submit" 
                disabled={isLoading}
                className={`btn-primary !px-12 !py-4 flex items-center gap-2 group ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Save size={20} />
                <span>{isLoading ? 'Saving...' : 'Save Details'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Suggestions Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-white/10" />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40 text-center">
              Suggestion for Places to Visit/Activites to preform
            </h3>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { title: 'Eiffel Tower', cat: 'Landmark', img: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&q=80&w=400' },
              { title: 'Louvre Museum', cat: 'Art & Culture', img: 'https://images.unsplash.com/photo-1544860707-c352cc5a92e3?auto=format&fit=crop&q=80&w=400' },
              { title: 'Seine River Cruise', cat: 'Activity', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=400' },
              { title: 'Notre Dame', cat: 'Architecture', img: 'https://images.unsplash.com/photo-1478391679764-b2d8b3cd1e94?auto=format&fit=crop&q=80&w=400' },
              { title: 'Montmartre', cat: 'District', img: 'https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?auto=format&fit=crop&q=80&w=400' },
              { title: 'Arc de Triomphe', cat: 'Monuments', img: 'https://images.unsplash.com/photo-1503917988258-f87a78e3c995?auto=format&fit=crop&q=80&w=400' }
            ].map((item, i) => (
              <div key={i} className="card !p-0 overflow-hidden group cursor-pointer border-white/10 hover:border-travel-pink/50 transition-all shadow-xl shadow-black/40">
                <div className="aspect-square relative overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-travel-pink mb-1">{item.cat}</p>
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CreateTrip;

