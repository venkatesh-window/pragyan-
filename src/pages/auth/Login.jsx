import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Check for Doctor Email Domain logic
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    if (email.toLowerCase().includes('@hospital.com')) {
        // Simulate Doctor Login
        setTimeout(() => {
            if (password === 'password123') { 
                localStorage.setItem('role', 'doctor');
                localStorage.setItem('doctorName', 'Dr. Sarah Smith');
                navigate('/doctor/dashboard');
            } else {
                alert('Invalid credentials for Doctor Portal');
                setLoading(false);
            }
        }, 1000);
        return;
    }
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        navigate('/patient/dashboard');
      } else {
        alert(result.error);
        setLoading(false);
      }
    } catch (error) {
       console.error(error);
       alert('Login failed. Is the server running?');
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
        <div style={{ flex: '1', background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: 'white', position: 'relative', overflow: 'hidden', minHeight: '600px' }}>
            {/* Decorative Overlay Circles */}
            <div style={{ position: 'absolute', top: '-20%', left: '-20%', width: '140%', height: '140%', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '120%', height: '120%', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            
            <div style={{ position: 'relative', zIndex: 10 }}>
                <div style={{ width: '4rem', height: '4rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                    <LogIn size={32} color="white" />
                </div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2' }}>Welcome to <br/>HealioCare</h1>
                <p style={{ fontSize: '1.1rem', opacity: '0.9', lineHeight: '1.6', maxWidth: '300px' }}>
                    Your trusted partner in healthcare management. Access your medical records, appointments, and doctors all in one place.
                </p>
                
                <div style={{ marginTop: '3rem', display: 'flex', gap: '0.5rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', opacity: '1' }}></div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', opacity: '0.5' }}></div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white', opacity: '0.5' }}></div>
                </div>
            </div>
        </div>

        {/* Right Side - Form Panel */}
        <div style={{ flex: '1', padding: '3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'white' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>Sign In</h2>
                <p style={{ color: '#64748b', fontSize: '1rem' }}>Enter your details to access your account</p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    required 
                    style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.8rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#1e293b', fontSize: '1rem', outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => { e.target.style.borderColor = '#38bdf8'; e.target.style.background = '#ffffff'; e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}>Password</label>
                  <Link to="/forgot-password" style={{ fontSize: '0.85rem', color: '#0ea5e9', fontWeight: '600', textDecoration: 'none' }}>Forgot password?</Link>
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    required 
                    style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.8rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#1e293b', fontSize: '1rem', outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => { e.target.style.borderColor = '#38bdf8'; e.target.style.background = '#ffffff'; e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                style={{ 
                    marginTop: '0.5rem', 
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
                {loading ? 'Logging in...' : 'Sign In'}
                {!loading && <LogIn size={20} />}
              </button>

              <div style={{ position: 'relative', margin: '1.25rem 0', textAlign: 'center' }}>
                <div style={{ position: 'absolute', left: 0, top: '50%', width: '100%', height: '1px', background: '#e2e8f0' }}></div>
                <span style={{ position: 'relative', background: 'white', padding: '0 1rem', color: '#94a3b8', fontSize: '0.8rem', fontWeight: '500' }}>OR CONTINUE WITH</span>
              </div>

              <button 
                type="button"
                style={{ 
                    padding: '0.875rem', 
                    width: '100%', 
                    background: 'white', 
                    border: '1px solid #c7d2fe', 
                    borderRadius: '0.75rem', 
                    color: '#475569', 
                    fontSize: '0.95rem', 
                    fontWeight: '600', 
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#818cf8'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = '#c7d2fe'; }}
                onClick={async (e) => {
                    const form = e.target.closest('form');
                    const inputs = form.querySelectorAll('input');
                    const demoEmail = 'alice@example.com';
                    const demoPass = 'password123';
                    
                    inputs[0].value = demoEmail;
                    inputs[1].value = demoPass;
                    
                    setLoading(true);
                    try {
                        const res = await fetch('http://localhost:5000/api/auth/login', {
                            method: 'POST', 
                            headers: {'Content-Type': 'application/json'},
                            body: JSON.stringify({ email: demoEmail, password: demoPass })
                        });
                        
                        if (res.ok) {
                            const data = await res.json();
                            localStorage.setItem('token', data.token);
                            localStorage.setItem('user', JSON.stringify(data.user));
                            navigate('/patient/dashboard');
                        } else {
                            const regRes = await fetch('http://localhost:5000/api/auth/register', {
                                method: 'POST',
                                headers: {'Content-Type': 'application/json'},
                                body: JSON.stringify({ 
                                    firstName: 'Alice', lastName: 'Demo', email: demoEmail, 
                                    phone: '1234567890', password: demoPass 
                                })
                            });
                            
                            if (regRes.ok) {
                                 const regData = await regRes.json();
                                 localStorage.setItem('token', regData.token);
                                 localStorage.setItem('user', JSON.stringify(regData.user));
                                 navigate('/patient/dashboard');
                            } else {
                                alert("Demo setup failed. Please register manually.");
                                setLoading(false);
                            }
                        }
                    } catch (err) {
                        console.error(err);
                        alert("Server error. Check backend.");
                        setLoading(false);
                    }
                }}
              >
                Auto-fill Patient Demo
              </button>
            </form>
            
            <p style={{ marginTop: '2rem', textAlign: 'center', color: '#64748b', fontSize: '0.95rem' }}>
              Don't have an account? <Link to="/register" style={{ color: '#0ea5e9', fontWeight: '600', textDecoration: 'none' }}>Create an account</Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
