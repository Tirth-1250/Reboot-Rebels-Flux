import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { supabase } from '../utils/supabase.js';

const NAV_LINKS = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/impact', label: 'Impact', icon: '🌟' },
  { path: '/testimonials', label: 'Stories', icon: '💬' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Hide Navbar on certain routes
  const hideNavRoutes = ['/login', '/profile'];
  if (hideNavRoutes.includes(location.pathname)) return null;

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate('/login');
    } catch (e) {
      console.error('Logout error UI:', e);
    }
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <nav className="navbar" id="main-navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">🤝</div>
            <span>VolunteerMatch</span>
          </Link>
          
          <div className="navbar-links">
            {NAV_LINKS.map(link => {
              if (link.path === '/' && user) return null;
              return (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              );
            })}
            {user?.role === 'admin' && (
              <Link 
                to="/admin" 
                className={`navbar-link ${location.pathname === '/admin' ? 'active' : ''}`}
                style={{color: 'var(--clay-accent-dark)', fontWeight: 700}}
              >
                Admin
              </Link>
            )}
          </div>
          
          <div className="navbar-actions">
            {user ? (
              <button onClick={handleLogout} className="clay-btn clay-btn-secondary clay-btn-sm">
                Logout
              </button>
            ) : (
              <Link to="/login" className="clay-btn clay-btn-primary clay-btn-sm">
                Get Started
              </Link>
            )}
            <button 
              className="navbar-mobile-toggle" 
              onClick={() => setMobileOpen(true)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div 
        className={`mobile-nav-overlay ${mobileOpen ? 'active' : ''}`} 
        onClick={closeMenu} 
      />
      <div className={`mobile-nav ${mobileOpen ? 'active' : ''}`}>
        <div style={{display:'flex', justifyContent:'flex-end', marginBottom:'var(--space-lg)'}}>
          <button 
            className="clay-btn-icon clay-btn clay-btn-secondary" 
            onClick={closeMenu}
          >
            ✕
          </button>
        </div>
        
        {NAV_LINKS.map(link => {
          if (link.path === '/' && user) return null;
          return (
            <Link 
              key={link.path}
              to={link.path} 
              className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {link.icon} {link.label}
            </Link>
          );
        })}
        {user?.role === 'admin' && (
          <Link 
            to="/admin" 
            className={`mobile-nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
            style={{color: 'var(--clay-accent-dark)', fontWeight: 700}}
            onClick={closeMenu}
          >
            ⚙️ Admin Center
          </Link>
        )}
        
        <div style={{marginTop:'var(--space-lg)'}}>
          {user ? (
            <button 
              className="clay-btn clay-btn-secondary" 
              onClick={() => { closeMenu(); handleLogout(); }}
              style={{width:'100%', textAlign:'center'}}
            >
              Logout
            </button>
          ) : (
            <Link 
              to="/login" 
              className="clay-btn clay-btn-primary" 
              onClick={closeMenu}
              style={{width:'100%', textAlign:'center'}}
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
