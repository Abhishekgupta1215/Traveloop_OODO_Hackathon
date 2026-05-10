import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, User, ArrowRight, Camera, Globe, MapPin, Phone, Mail, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface LoginProps {
  isSignup?: boolean;
}

const Login: React.FC<LoginProps> = ({ isSignup = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    city: '',
    country: '',
    additionalInfo: '',
    username: '',
    password: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (isSignup) {
        const { error: signUpError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              first_name: formData.firstName,
              last_name: formData.lastName,
              phone: formData.phoneNumber,
              city: formData.city,
              country: formData.country,
              additional_info: formData.additionalInfo,
            }
          }
        });
        if (signUpError) throw signUpError;
        alert('Verification email sent! Please check your inbox.');
      } else {
        // In a real app, we might use email or username. 
        // Supabase typically uses email.
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: formData.username, 
          password: formData.password,
        });
        if (signInError) throw signInError;
        navigate('/');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-travel-pink/10 via-slate-950 to-travel-blue/10">
      <div className={`card w-full ${isSignup ? 'max-w-3xl' : 'max-w-md'} animate-in fade-in slide-in-from-bottom-4 duration-700 shadow-2xl shadow-travel-pink/5 border-white/10`}>
        <div className="text-center mb-8">
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-travel-pink flex items-center justify-center overflow-hidden mx-auto shadow-xl shadow-travel-pink/20 group cursor-pointer transition-transform hover:scale-105 active:scale-95">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile Placeholder" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 bg-travel-pink text-slate-950 p-1.5 rounded-full shadow-lg border-4 border-slate-900">
              <Plus size={14} />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-2 font-outfit uppercase italic tracking-tighter">
            {isSignup ? 'Registration Screen' : 'Login Screen'}
          </h2>
          <p className="text-slate-400 text-sm font-medium tracking-wide">
            {isSignup ? 'Complete your traveler profile' : 'Welcome back to your travel world'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-bold uppercase tracking-widest text-center animate-shake">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleAuth}>
          {isSignup ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Row 1: Names */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">First Name</label>
                  <div className="relative group">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                    <input 
                      type="text" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter First Name"
                      className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Last Name</label>
                  <div className="relative group">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                    <input 
                      type="text" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter Last Name"
                      className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                      required
                    />
                  </div>
                </div>

                {/* Row 2: Email & Phone */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter Email Address"
                      className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Phone Number</label>
                  <div className="relative group">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                    <input 
                      type="tel" 
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      placeholder="Enter Phone Number"
                      className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                    />
                  </div>
                </div>

                {/* Row 3: City & Country */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">City</label>
                  <div className="relative group">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                    <input 
                      type="text" 
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Enter City"
                      className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Country</label>
                  <div className="relative group">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                    <input 
                      type="text" 
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      placeholder="Enter Country"
                      className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                    />
                  </div>
                </div>
              </div>

              {/* Row 4: Additional Info */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Additional Information ....</label>
                <div className="relative group">
                  <FileText className="absolute left-3 top-4 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                  <textarea 
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    placeholder="Tell us more about your travel preferences..."
                    className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600 min-h-[100px] resize-none"
                  />
                </div>
              </div>

              {/* Password for Signup */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Create Password</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                  <input 
                    type="password" 
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Create a strong password"
                    className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                    required
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                  <input 
                    type="email" 
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Enter your registered email"
                    className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Password</label>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-travel-pink transition-colors" />
                  <input 
                    type="password" 
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    className="w-full bg-slate-800/40 border border-white/5 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-travel-pink/50 focus:bg-slate-800/80 transition-all text-sm placeholder:text-slate-600"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col items-center gap-6 pt-4">
            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-primary w-full max-w-xs flex items-center justify-center gap-2 group !py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="font-outfit uppercase tracking-widest font-black">
                {isLoading ? 'Processing...' : (isSignup ? 'Register Users' : 'Login Button')}
              </span>
              {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>
            
            <div className="text-[10px] font-bold uppercase tracking-widest">
              <span className="text-slate-500">
                {isSignup ? 'Already have an account?' : "Don't have an account yet?"}
              </span>
              <Link 
                to={isSignup ? '/login' : '/signup'} 
                className="ml-2 text-travel-pink hover:underline decoration-travel-pink/30 underline-offset-4"
              >
                {isSignup ? 'Log in here' : 'Sign up now'}
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const PlusCircle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

export default Login;

