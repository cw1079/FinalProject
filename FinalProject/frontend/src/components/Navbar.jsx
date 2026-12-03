/**
 * Navbar Component.
 * The primary navigation header for the application.
 * Handles user logout and implements a "hide on scroll down, show on scroll up" behavior.
 */
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);

  // Effect to handle the sticky navbar behavior
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Hide navbar if we've scrolled down more than 120px, show it when scrolling up
      setHidden(y > 120 && y > lastY);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /**
   * Logs out the user and redirects to the landing page.
   */
  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className={`navbar ${hidden ? 'navbar-hidden' : ''}`}>
      <Link to="/" className="brand">GameMatch</Link>
      <nav className="nav-links">
        <NavLink to="/activities">Browse</NavLink>
        {user ? (
          <>
            <NavLink to="/preferences">Recommend</NavLink>
            <NavLink to="/favorites">Favorites</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <button className="btn-link" onClick={handleLogout}>Logout</button>
            <span className="hello">Hi, {user.username}</span>
          </>
        ) : (
          <>
            <NavLink to="/register">Register</NavLink>
            <NavLink to="/login">Login</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}