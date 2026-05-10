import React, { useState } from 'react';
import { Plus, Calendar, DollarSign, ArrowLeft, Trash2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Section {
  id: string;
  title: string;
  description: string;
  dateRange: string;
  budget: string;
}

const ItineraryBuilder = () => {
  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      title: 'Section 1:',
      description: 'All the necessary information about this section. This can be anything like travel section, hotel or any other activity',
      dateRange: 'xxx to yyy',
      budget: 'Budget of this section'
    },
    {
      id: '2',
      title: 'Section 2:',
      description: 'All the necessary information about this section. This can be anything like travel section, hotel or any other activity',
      dateRange: 'xxx to yyy',
      budget: 'Budget of this section'
    },
    {
      id: '3',
      title: 'Section 3:',
      description: 'All the necessary information about this section. This can be anything like travel section, hotel or any other activity',
      dateRange: 'xxx to yyy',
      budget: 'Budget of this section'
    }
  ]);

  const addSection = () => {
    const newSection: Section = {
      id: Date.now().toString(),
      title: `Section ${sections.length + 1}:`,
      description: '',
      dateRange: '',
      budget: ''
    };
    setSections([...sections, newSection]);
  };

  const removeSection = (id: string) => {
    setSections(sections.filter(s => s.id !== id));
  };

  const updateSection = (id: string, field: keyof Section, value: string) => {
    setSections(sections.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-32">
      <header className="px-8 py-6 flex items-center glass sticky top-0 z-40">
        <Link to="/" className="mr-6 text-white/60 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-bold uppercase tracking-widest text-travel-pink">Traveloop</h1>
        <div className="ml-auto">
          <button className="btn-primary !px-8 !py-3 text-xs font-black uppercase tracking-widest italic shadow-lg shadow-travel-pink/20">
            Build Itinerary Screen
          </button>
        </div>
      </header>

      <main className="px-8 mt-12 max-w-5xl mx-auto">
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={section.id} className="card group border-white/10 hover:border-travel-pink/30 transition-all bg-slate-900/40 relative">
              <div className="flex justify-between items-center mb-6">
                <input 
                  type="text" 
                  value={section.title}
                  onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                  className="text-2xl font-black italic uppercase tracking-tighter text-white bg-transparent border-none outline-none focus:text-travel-pink transition-colors w-full"
                />
                <button 
                  onClick={() => removeSection(section.id)}
                  className="p-2 text-white/5 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="relative group/field">
                  <div className="absolute top-4 left-4 text-travel-blue opacity-40 group-focus-within/field:opacity-100 transition-opacity">
                    <Info size={18} />
                  </div>
                  <textarea 
                    value={section.description}
                    onChange={(e) => updateSection(section.id, 'description', e.target.value)}
                    placeholder="All the necessary information about this section. This can be anything like travel section, hotel or any other activity"
                    className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium text-slate-300 min-h-[120px] focus:border-travel-blue/50 focus:bg-slate-950 outline-none transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group/field">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-travel-green opacity-40 group-focus-within/field:opacity-100 transition-opacity">
                      <Calendar size={18} />
                    </div>
                    <input 
                      type="text" 
                      value={section.dateRange}
                      onChange={(e) => updateSection(section.id, 'dateRange', e.target.value)}
                      placeholder="Date Range: xxx to yyy"
                      className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold uppercase tracking-widest text-slate-300 focus:border-travel-green/50 focus:bg-slate-950 outline-none transition-all"
                    />
                  </div>
                  <div className="relative group/field">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-travel-yellow opacity-40 group-focus-within/field:opacity-100 transition-opacity">
                      <DollarSign size={18} />
                    </div>
                    <input 
                      type="text" 
                      value={section.budget}
                      onChange={(e) => updateSection(section.id, 'budget', e.target.value)}
                      placeholder="Budget of this section"
                      className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold uppercase tracking-widest text-slate-300 focus:border-travel-yellow/50 focus:bg-slate-950 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <button 
            onClick={addSection}
            className="w-full py-8 border-2 border-dashed border-white/5 rounded-3xl text-white/20 hover:text-travel-pink hover:border-travel-pink/50 hover:bg-travel-pink/5 transition-all flex items-center justify-center gap-4 group mt-12 shadow-2xl"
          >
            <div className="bg-slate-900 p-3 rounded-full group-hover:scale-110 transition-transform shadow-lg border border-white/5">
              <Plus size={24} />
            </div>
            <span className="text-xl font-black italic uppercase tracking-tighter">Add another Section</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default ItineraryBuilder;

