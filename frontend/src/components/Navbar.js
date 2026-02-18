import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/dashboard">Student and Bike <br />Management</Link>
        </div>
        <div className="navbar-menu">
          {['dashboard', 'students', 'students/new', 'bikes', 'bikes/new'].map(path => (
            <Link key={path} to={`/${path}`} className="nav-link">
              {path.includes('new') ? `Add ${path.split('/')[0].slice(0, -1)}` : path.charAt(0).toUpperCase() + path.slice(1).replace('/', ' ')}
            </Link>
          ))}
        </div>
        <div className="navbar-user">
          <span className="user-name">&nbsp;&nbsp; Welcome, {user?.username}</span>
          <button onClick={handleLogout} className="btn btn-danger">Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
