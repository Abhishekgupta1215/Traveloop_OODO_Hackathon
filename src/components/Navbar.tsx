import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  PlusCircle, 
  Map, 
  Search, 
  User, 
  CheckSquare, 
  LayoutDashboard, 
  StickyNote, 
  Receipt,
  Users
} from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: <Home size={20} />, label: 'Home' },
    { path: '/trips', icon: <Map size={20} />, label: 'My Trips' },
    { path: '/create-trip', icon: <PlusCircle size={20} />, label: 'Plan' },
    { path: '/search', icon: <Search size={20} />, label: 'Explore' },
    { path: '/community', icon: <Users size={20} />, label: 'Community' },
    { path: '/profile', icon: <User size={20} />, label: 'Profile' },
  ];

  const adminItems = [
    { path: '/admin', icon: <LayoutDashboard size={20} />, label: 'Admin' },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="glass px-6 py-3 rounded-full flex items-center gap-8 shadow-2xl shadow-black/50 border-white/20">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              location.pathname === item.path 
                ? 'text-travel-pink scale-110' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
          </Link>
        ))}
        <div className="w-px h-6 bg-white/10 mx-2" />
        {adminItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              location.pathname === item.path 
                ? 'text-travel-pink scale-110' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
