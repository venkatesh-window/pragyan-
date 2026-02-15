import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Stethoscope, Menu, X, User, ChevronRight } from 'lucide-react';
import '../../index.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    return (userStr && token) ? JSON.parse(userStr) : null;
  });
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check user on route change
  useEffect(() => {
      const userStr = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      const newUser = (userStr && token) ? JSON.parse(userStr) : null;
      
      // Only update if user ID changed or login state changed
      if (JSON.stringify(newUser) !== JSON.stringify(user)) {
          setTimeout(() => setUser(newUser), 0);
      }
  }, [location, user]);

  const handleLogout = () => {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      setUser(null);
      window.location.href = '/'; 
  };

  return (
    <nav className="glass-nav" style={{ 
        boxShadow: isScrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none',
        transition: 'all 0.3s ease',
        padding: isScrolled ? '0.75rem 0' : '1.5rem 0'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Logo */}
        <Link to={user ? "/patient/dashboard" : "/"} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{ padding: '0.5rem', borderRadius: '0.75rem', background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Stethoscope size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.025em', color: '#0f172a' }}>
            Healio<span style={{ color: '#0ea5e9' }}>Care</span>
          </span>
        </Link>

        {/* Desktop Links - Hide if logged in */}
        {!user && (
            <div className="hidden-mobile" style={{ display: 'flex', gap: '2rem', fontWeight: '500', color: '#475569' }}>
            <Link to="/" style={{ color: 'inherit' }} className="hover:text-primary">Home</Link>
            <Link to="/services" style={{ color: 'inherit' }} className="hover:text-primary">Services</Link>
            <Link to="/doctors" style={{ color: 'inherit' }} className="hover:text-primary">Find Doctors</Link>
            <Link to="/emergency" style={{ color: 'var(--danger-color)', fontWeight: '600' }}>Emergency</Link>
            </div>
        )}

        {/* Auth Buttons / User Profile */}
        <div className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {user ? (
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <Link to="/patient/dashboard" className="btn btn-outline" style={{ border: 'none', color: '#0ea5e9' }}>
                     Dashboard
                 </Link>
                 <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1rem' }}>
                     Logout
                 </button>
             </div>
          ) : (
            <>
                <Link to="/login" style={{ fontWeight: '600', color: '#475569', textDecoration: 'none', padding: '0.5rem 1rem' }}>Log In</Link>
                <Link to="/register" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem' }}>
                    Get Started
                </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-only"
          style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', display: 'none' }} 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
            .hidden-mobile { display: none !important; }
            .mobile-only { display: block !important; }
        }
        .hover\\:text-primary:hover { color: var(--primary-light) !important; }
      `}</style>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{ 
            position: 'absolute', 
            top: '100%', 
            left: 0, 
            width: '100%', 
            background: 'rgba(15, 23, 42, 0.95)', 
            backdropFilter: 'blur(16px)', 
            borderBottom: '1px solid var(--border-color)', 
            padding: '2rem', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1.5rem',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
        }} className="animate-fade-in">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.125rem', fontWeight: '500', color:'#e2e8f0' }}>Home</Link>
          <Link to="/services" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.125rem', fontWeight: '500', color:'#e2e8f0' }}>Services</Link>
          <Link to="/doctors" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.125rem', fontWeight: '500', color:'#e2e8f0' }}>Find Doctors</Link>
          <Link to="/emergency" style={{ fontSize: '1.125rem', fontWeight: '700', color: 'var(--danger-color)' }} onClick={() => setMobileMenuOpen(false)}>Emergency</Link>
          <div style={{ height: '1px', background: 'var(--border-color)', margin: '0.5rem 0' }}></div>
          <Link to="/login" className="btn btn-outline" style={{ justifyContent: 'center' }} onClick={() => setMobileMenuOpen(false)}>Log In</Link>
          <Link to="/register" className="btn btn-primary" style={{ justifyContent: 'center' }} onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
