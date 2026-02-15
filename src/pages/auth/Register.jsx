import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Phone, Mail, Lock, UserPlus } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Extract data using FormData for cleaner, robust handling
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        navigate('/patient/dashboard');
      } else {
        alert(result.error || 'Registration failed');
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      alert('Network error. Ensure the backend server is running.');
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'linear-gradient(135deg, #f0f9ff 0%, #dbeafe 100%)', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Background Decor - Subtle Circles */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', background: 'rgba(56, 189, 248, 0.15)', borderRadius: '50%', filter: 'blur(80px)' }}></div>
          <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '40%', height: '40%', background: 'rgba(125, 211, 252, 0.15)', borderRadius: '50%', filter: 'blur(80px)' }}></div>
      </div>

      <div className="card" style={{ width: '100%', maxWidth: '1000px', display: 'flex', overflow: 'hidden', position: 'relative', zIndex: 10, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderRadius: '2rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 10px 15px -10px rgba(0, 0, 0, 0.05)', border: '1px solid rgba(255, 255, 255, 1)' }}>
        
        {/* Left Side - Decorative Panel */}
        <div style={{ flex: '1', background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: 'white', position: 'relative', overflow: 'hidden', minHeight: '650px' }}>
            {/* Decorative Overlay Circles */}
            <div style={{ position: 'absolute', top: '-20%', left: '-20%', width: '140%', height: '140%', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '120%', height: '120%', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            
            <div style={{ position: 'relative', zIndex: 10 }}>
                <div style={{ width: '4rem', height: '4rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                    <UserPlus size={32} color="white" />
                </div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2' }}>Join <br/>HealioCare</h1>
                <p style={{ fontSize: '1.1rem', opacity: '0.9', lineHeight: '1.6', maxWidth: '300px' }}>
                    Create your account to start managing your health journey effectively. Connect with doctors and track your records securely.
                </p>
                
                <div style={{ marginTop: '3rem', display: 'flex', gap: '0.5rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', opacity: '0.5' }}></div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', opacity: '1' }}></div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', opacity: '0.5' }}></div>
                </div>
            </div>
        </div>

        {/* Right Side - Form Panel */}
        <div style={{ flex: '1.2', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'white' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>Create Account</h2>
                <p style={{ color: '#64748b', fontSize: '1rem' }}>Enter your details to get started</p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}>First Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input 
                      name="firstName" 
                      type="text" 
                      placeholder="John" 
                      required 
                      style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.5rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#1e293b', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s' }}
                      onFocus={(e) => { e.target.style.borderColor = '#38bdf8'; e.target.style.background = '#ffffff'; e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.1)'; }}
                      onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}>Last Name</label>
                  <input 
                    name="lastName" 
                    type="text" 
                    placeholder="Doe" 
                    required 
                    style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#1e293b', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => { e.target.style.borderColor = '#38bdf8'; e.target.style.background = '#ffffff'; e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}>Mobile Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input 
                    name="phone" 
                    type="tel" 
                    placeholder="+91 98765 43210" 
                    required 
                    style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.8rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#1e293b', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => { e.target.style.borderColor = '#38bdf8'; e.target.style.background = '#ffffff'; e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input 
                    name="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    required 
                    style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.8rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#1e293b', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => { e.target.style.borderColor = '#38bdf8'; e.target.style.background = '#ffffff'; e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input 
                    name="password" 
                    type="password" 
                    placeholder="••••••••" 
                    required 
                    style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.8rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#1e293b', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => { e.target.style.borderColor = '#38bdf8'; e.target.style.background = '#ffffff'; e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                style={{ 
                    marginTop: '1rem', 
                    padding: '0.875rem', 
                    width: '100%', 
                    backgroundColor: '#0ea5e9', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '0.75rem', 
                    fontSize: '1rem', 
                    fontWeight: '600', 
                    cursor: loading ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 6px -1px rgba(14, 165, 233, 0.2)',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                }}
                onMouseOver={(e) => !loading && (e.currentTarget.style.backgroundColor = '#0284c7')}
                onMouseOut={(e) => !loading && (e.currentTarget.style.backgroundColor = '#0ea5e9')}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
                {!loading && <UserPlus size={20} />}
              </button>

            </form>
            
            <p style={{ marginTop: '2rem', textAlign: 'center', color: '#64748b', fontSize: '0.95rem' }}>
              Already have an account? <Link to="/login" style={{ color: '#0ea5e9', fontWeight: '600', textDecoration: 'none' }}>Log In</Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
