import React from 'react';
import { Search, Filter, ArrowUpDown, ArrowLeft, Download, FileText, CheckCircle2, MoreVertical, CreditCard, AlertTriangle, TrendingDown, PieChart as PieChartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ExpenseInvoice = () => {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-white">
      <header className="px-8 py-6 flex justify-between items-center glass sticky top-0 z-40">
        <h1 className="text-xl font-bold text-travel-pink font-outfit uppercase tracking-widest">Traveloop</h1>
        <div className="flex-1 max-w-4xl mx-12 hidden md:block">
           <div className="relative">
              <input 
                type="text" 
                placeholder="Search invoices..." 
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-3 pl-6 pr-4 focus:border-travel-blue outline-none text-sm transition-all italic"
              />
           </div>
        </div>
        <div className="flex gap-4 items-center">
          <button className="btn-secondary py-2! px-6! text-[10px] font-black uppercase tracking-widest italic border-white/10">
            <Filter size={14} className="mr-2 inline" /> Filter
          </button>
          <button className="btn-secondary py-2! px-6! text-[10px] font-black uppercase tracking-widest italic border-white/10">
            Sort <ArrowUpDown size={14} className="ml-2 inline" />
          </button>
          <div className="flex items-center gap-4 ml-4">
            {user ? (
              <Link to="/profile" className="w-10 h-10 rounded-full bg-slate-800 border-2 border-travel-blue overflow-hidden hover:scale-110 transition-transform">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
              </Link>
            ) : (
              <Link to="/login" className="btn-secondary py-2! px-6! text-[10px] font-black uppercase tracking-widest italic border-travel-pink/30 text-travel-pink hover:bg-travel-pink hover:text-slate-950 transition-all">
                Log In
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="px-8 mt-8 max-w-[1600px] mx-auto">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">Expense Invoice / billing screen Screen 14</h2>
        
        <Link to="/trips" className="flex items-center gap-2 text-white/40 hover:text-travel-blue transition-colors text-xs font-bold uppercase tracking-widest mb-8">
          <ArrowLeft size={16} /> back to My Trips
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12 items-start">
          {/* Top Invoice Info Card */}
          <div className="lg:col-span-3 card border-white/10 bg-slate-900/40 p-8 flex flex-col md:flex-row gap-12 justify-between">
            <div className="flex gap-6 items-center">
              <div className="w-32 h-32 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center p-4">
                 <TrendingDown size={48} className="text-travel-pink opacity-20" />
              </div>
              <div className="space-y-1">
                 <h3 className="text-lg font-black text-white uppercase tracking-tighter italic">Trip to Europe Adventure</h3>
                 <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">May 20 - Jun 05, 2025 • 4 cities</p>
                 <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">created by James</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-6">
              <div>
                 <p className="text-[8px] font-black uppercase tracking-widest text-white/20 mb-1">Invoice Id</p>
                 <p className="text-xs font-bold text-white uppercase tracking-widest">INV-xyz-30290</p>
              </div>
              <div>
                 <p className="text-[8px] font-black uppercase tracking-widest text-white/20 mb-1">Generated date</p>
                 <p className="text-xs font-bold text-white uppercase tracking-widest">May 20, 2025</p>
              </div>
              <div>
                 <p className="text-[8px] font-black uppercase tracking-widest text-white/20 mb-1">Traveler Details:</p>
                 <p className="text-xs font-bold text-white uppercase tracking-widest leading-relaxed">James<br/>Arjun<br/>Jerry<br/>Cristina</p>
              </div>
              <div className="flex flex-col justify-end">
                 <p className="text-[8px] font-black uppercase tracking-widest text-white/20 mb-1">Payment status - pending</p>
              </div>
            </div>
          </div>

          {/* Budget Insights Sidebar */}
          <div className="card border-white/10 bg-slate-900/40 p-8 h-full">
             <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6">budget Insights</h4>
             <div className="flex flex-col items-center gap-8">
                <div className="w-32 h-32 rounded-full border-[12px] border-white/5 border-t-travel-pink border-r-travel-pink/50 relative">
                   <div className="absolute inset-0 flex items-center justify-center">
                      <PieChartIcon size={24} className="text-white/10" />
                   </div>
                </div>
                <div className="w-full space-y-2">
                   <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-white/40">Total Budget:</span>
                      <span>20000</span>
                   </div>
                   <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-white/40">total spent:</span>
                      <span className="text-red-400">22000</span>
                   </div>
                   <div className="flex justify-between text-[10px] font-black uppercase tracking-widest border-t border-white/5 pt-2">
                      <span className="text-white/40">Remaining:</span>
                      <span className="text-red-400">-2000</span>
                   </div>
                </div>
                <button className="w-full btn-secondary !py-3 !px-6 text-[10px] font-black uppercase tracking-widest italic border-white/10">View Full Budget</button>
             </div>
          </div>

          {/* Invoice Table (Full Width Below) */}
          <div className="lg:col-span-4 card p-0! overflow-hidden border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="py-6 px-8 text-[10px] font-black uppercase tracking-widest text-white/20">#</th>
                  <th className="py-6 px-8 text-[10px] font-black uppercase tracking-widest text-white/20">Category</th>
                  <th className="py-6 px-8 text-[10px] font-black uppercase tracking-widest text-white/20">Description</th>
                  <th className="py-6 px-8 text-[10px] font-black uppercase tracking-widest text-white/20">Qty/details</th>
                  <th className="py-6 px-8 text-[10px] font-black uppercase tracking-widest text-white/20">Unit Cost</th>
                  <th className="py-6 px-8 text-[10px] font-black uppercase tracking-widest text-white/20">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { cat: 'hotel', desc: 'hotel booking paris', qty: '3 nights', unit: '3000', amt: '9000' },
                  { cat: 'travel', desc: 'flight bookings (DEL -> PAR)', qty: '1', unit: '12000', amt: '12000' },
                  { cat: '', desc: '', qty: '', unit: '', amt: '' },
                  { cat: '', desc: '', qty: '', unit: '', amt: '' },
                  { cat: '', desc: '', qty: '', unit: '', amt: '' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group h-16">
                    <td className="px-8 text-white/20 font-mono text-xs italic">{row.cat ? i + 1 : ''}</td>
                    <td className="px-8 text-white/80 font-bold uppercase tracking-widest text-xs italic">{row.cat}</td>
                    <td className="px-8 text-white/40 text-xs italic">{row.desc}</td>
                    <td className="px-8 text-white/80 text-xs font-bold uppercase tracking-widest">{row.qty}</td>
                    <td className="px-8 text-white/40 font-mono text-xs">{row.unit}</td>
                    <td className="px-8 text-white font-mono font-bold text-xs">{row.amt}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-900/50">
                <tr>
                   <td colSpan={5} className="py-4 px-8 text-right text-[10px] font-black uppercase tracking-widest text-white/40 italic">Subtotal</td>
                   <td className="py-4 px-8 text-white font-mono text-sm">$ 21000</td>
                </tr>
                <tr>
                   <td colSpan={5} className="py-4 px-8 text-right text-[10px] font-black uppercase tracking-widest text-white/40 italic">tax(5%)</td>
                   <td className="py-4 px-8 text-white font-mono text-sm">$ 1050</td>
                </tr>
                <tr className="border-b border-white/10">
                   <td colSpan={5} className="py-4 px-8 text-right text-[10px] font-black uppercase tracking-widest text-white/40 italic">Discount</td>
                   <td className="py-4 px-8 text-white font-mono text-sm">$ 50</td>
                </tr>
                <tr className="bg-white/10">
                   <td colSpan={5} className="py-6 px-8 text-right text-sm font-black uppercase tracking-[0.3em] text-white">Grand Total</td>
                   <td className="py-6 px-8 text-white font-mono text-xl font-black italic">$ 22000</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
           <button className="btn-secondary !py-4 !px-10 text-[10px] font-black uppercase tracking-widest italic border-white/10">Download Invoice</button>
           <button className="btn-secondary !py-4 !px-10 text-[10px] font-black uppercase tracking-widest italic border-white/10">Export as PDF</button>
           <button className="ml-auto btn-secondary !py-4 !px-12 text-[10px] font-black uppercase tracking-widest italic border-white/10 hover:bg-travel-green hover:text-slate-950 transition-all">Mark as paid</button>
        </div>
      </main>
    </div>
  );
};

export default ExpenseInvoice;

