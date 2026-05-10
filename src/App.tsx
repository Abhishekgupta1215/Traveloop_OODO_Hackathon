import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import CreateTrip from './pages/CreateTrip';
import ItineraryBuilder from './pages/ItineraryBuilder';
import TripListing from './pages/TripListing';
import UserProfile from './pages/UserProfile';
import Search from './pages/Search';
import ItineraryView from './pages/ItineraryView';
import Community from './pages/Community';
import PackingChecklist from './pages/PackingChecklist';
import AdminPanel from './pages/AdminPanel';
import TripNotes from './pages/TripNotes';
import ExpenseInvoice from './pages/ExpenseInvoice';
import PublicItinerary from './pages/PublicItinerary';
import Navbar from './components/Navbar';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-travel-pink border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-white pb-24">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Login isSignup />} />
            <Route path="/public/:id" element={<PublicItinerary />} />
            <Route path="/search" element={<Search />} />
            <Route path="/community" element={<Community />} />

            {/* Protected Routes */}
            <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            <Route path="/trips" element={<ProtectedRoute><TripListing /></ProtectedRoute>} />
            <Route path="/create-trip" element={<ProtectedRoute><CreateTrip /></ProtectedRoute>} />
            <Route path="/itinerary-builder/:id" element={<ProtectedRoute><ItineraryBuilder /></ProtectedRoute>} />
            <Route path="/itinerary/:id" element={<ProtectedRoute><ItineraryView /></ProtectedRoute>} />
            <Route path="/packing/:id" element={<ProtectedRoute><PackingChecklist /></ProtectedRoute>} />
            <Route path="/notes/:id" element={<ProtectedRoute><TripNotes /></ProtectedRoute>} />
            <Route path="/invoice/:id" element={<ProtectedRoute><ExpenseInvoice /></ProtectedRoute>} />
            
            {/* Admin Route */}
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
          <Navbar />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

