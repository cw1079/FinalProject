 import {Link, NavLink, useNavigate} from 'react-router-dom';
 import {useAuth} from '../context/AuthContext.jsx'; 
 
 
 function Navbar() {
  const {user, logout} = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">GameMatch</Link>
      <nav className="nav-links">
        <NavLink to="/activities">Browse</NavLink>
        {user ? (
         <>
         <NavLink to="/preferences">Recommend</NavLink>
         <NavLink to="/favorites">Favorites</NavLink>
         <NavLink to="/profile">Profile</NavLink>
         <button className="btn-link" onClick={handleLogout}>Logout</button>
         <span className="hello">Hi, {user.name}</span>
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
 export default Navbar;