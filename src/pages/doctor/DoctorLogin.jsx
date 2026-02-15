import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Stethoscope, Lock, Mail, ArrowRight } from 'lucide-react';
import '../../index.css';

const DoctorLogin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock login for now, as we don't have separate doctor auth in backend yet
    setTimeout(() => {
        localStorage.setItem('role', 'doctor');
        localStorage.setItem('doctorName', 'Dr. Sarah Smith');
        setLoading(false);
        navigate('/doctor/dashboard');
    }, 1000);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', background: 'white', border: '1px solid #e2e8f0' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '60px', height: '60px', background: '#0ea5e9', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', transform: 'rotate(-5deg)' }}>
            <Stethoscope size={32} color="white" />
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', fontWeight: 'bold', color: '#0f172a' }}>Doctor Portal</h1>
          <p style={{ color: '#64748b' }}>Secure access for medical staff</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' }}>Hospital ID / Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input type="email" className="input" placeholder="dr.smith@hospital.com" style={{ paddingLeft: '2.5rem' }} required />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input type="password" className="input" placeholder="••••••••" style={{ paddingLeft: '2.5rem' }} required />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }} disabled={loading}>
            {loading ? 'Verifying Credentials...' : 'Access Dashboard'} {!loading && <ArrowRight size={18} />}
          </button>
          
          <button 
            type="button"
            className="btn btn-outline" 
            style={{ fontSize: '0.9rem', color: '#64748b', border: '1px solid #e2e8f0' }}
            onClick={() => {
                const mail = document.querySelector('input[type="email"]');
                const pass = document.querySelector('input[type="password"]');
                if(mail) mail.value = 'dr.smith@hospital.com';
                if(pass) pass.value = 'password123';
            }}
          >
            Auto-fill Demo Credentials
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
          <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
            Not a doctor? <Link to="/login" style={{ color: '#0ea5e9', fontWeight: '600' }}>Patient Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default DoctorLogin;
