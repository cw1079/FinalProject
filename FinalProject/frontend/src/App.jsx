/**
 * Main Application Component.
 * Sets up routing for all pages and provides the primary layout structure.
 * Handles conditional layout for the landing page vs. other pages.
 */
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Preferences from './pages/Preferences.jsx';
import Results from './pages/Results.jsx';
import Activities from './pages/Activities.jsx';
import ActivityDetails from './pages/ActivityDetails.jsx';
import Favorites from './pages/Favorites.jsx';
import Profile from './pages/Profile.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { pathname } = useLocation();
  const isLanding = pathname === '/';

  return (
    <div className={`app ${isLanding ? 'app-landing' : 'app-light'}`}>
      <Navbar />
      
      {/* Landing page uses a full-bleed layout, while other pages use a centered container */}
      {isLanding ? (
        <main className="full-bleed">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      ) : (
        <main className="container">
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/activities/:id" element={<ActivityDetails />} />
            
            {/* Authenticated routes */}
            <Route path="/preferences" element={<ProtectedRoute><Preferences /></ProtectedRoute>} />
            <Route path="/results"     element={<ProtectedRoute><Results /></ProtectedRoute>} />
            <Route path="/favorites"   element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
            <Route path="/profile"     element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            
            {/* Catch-all for 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      )}
      
      {!isLanding && (
        <footer className="footer">GameMatch · Find your perfect leisure activity</footer>
      )}
    </div>
  );
}