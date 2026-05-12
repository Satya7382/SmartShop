import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Store, LogOut, User, Menu, X, LayoutDashboard, Info } from 'lucide-react';
import NotificationBell from './NotificationBell';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'vendor': return '/vendor';
      case 'admin': return '/admin';
      default: return '/customer';
    }
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <Store size={28} />
          <span>SmartShop</span>
        </Link>

        <div className="navbar-links hide-mobile">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <NotificationBell />
              <Link to={getDashboardPath()} className="nav-link hide-mobile">
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
              <div className="user-info hide-mobile">
                <User size={16} />
                <span>{user.name}</span>
                <span className="user-role">{user.role}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline btn-sm hide-mobile">
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <div className="auth-buttons hide-mobile">
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}

          <button className="mobile-menu-btn hide-desktop" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-link" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/about" className="mobile-link" onClick={() => setMobileOpen(false)}>About</Link>
          {user ? (
            <>
              <Link to={getDashboardPath()} className="mobile-link" onClick={() => setMobileOpen(false)}>
                Dashboard
              </Link>
              <div className="mobile-user-info">
                <User size={16} />
                <span>{user.name}</span>
                <span className="user-role">{user.role}</span>
              </div>
              <button onClick={handleLogout} className="mobile-link" style={{ color: 'var(--danger)' }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-link" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/register" className="mobile-link" onClick={() => setMobileOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
