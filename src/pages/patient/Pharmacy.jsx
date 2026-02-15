import React, { useState } from 'react';
import { ShoppingCart, Search, Pill, FileText, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Pharmacy = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  
  const medicines = [
    { id: 1, name: 'Paracetamol 500mg', price: 20, type: 'Tablet', image: 'https://via.placeholder.com/100?text=P500' },
    { id: 2, name: 'Vitamin C Serum', price: 450, type: 'Bottle', image: 'https://via.placeholder.com/100?text=VitC' },
    { id: 3, name: 'Cough Syrup', price: 120, type: 'Syrup', image: 'https://via.placeholder.com/100?text=Cough' },
    { id: 4, name: 'Diabetes Care Kit', price: 999, type: 'Kit', image: 'https://via.placeholder.com/100?text=Sugar' },
  ];

  const addToCart = (med) => {
    setCart([...cart, med]);
  };

  return (
    <div style={{ paddingTop: '8rem', minHeight: '100vh', background: '#f8fafc' }}>
      <div className="container">
        
        <div style={{ marginBottom: '1rem' }}>
             <Link to="/patient/dashboard" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center' }}>← Back to Dashboard</Link>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a' }}>Online Pharmacy</h1>
          <button className="btn btn-primary" style={{ position: 'relative', width: '3rem', height: '3rem', padding: '0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => navigate('/payment')}>
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                  <span style={{ 
                      position: 'absolute', top: '-5px', right: '-5px', 
                      background: '#ef4444', color: 'white', 
                      width: '1.25rem', height: '1.25rem', borderRadius: '50%', 
                      fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '2px solid var(--bg-body)'
                  }}>
                      {cart.length}
                  </span>
              )}
          </button>
        </div>

        {/* Upload Prescription Banner */}
        <div className="card" style={{ background: 'linear-gradient(135deg, #0ea5e9, #38bdf8)', color: 'white', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Have a Prescription?</h2>
                <p style={{ opacity: 0.9 }}>Upload yours and we will deliver the exact medicines.</p>
            </div>
            <button className="btn" style={{ background: 'white', color: '#0ea5e9', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={18} /> Upload Now
            </button>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '2rem' }}>
             <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
             <input className="input" placeholder="Search for medicines..." style={{ paddingLeft: '3rem' }} />
        </div>

        {/* Medicine Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {medicines.map(med => (
                <div key={med.id} className="card animate-fade-in" style={{ padding: '0', overflow: 'hidden', background: 'white', border: '1px solid #e2e8f0' }}>
                    <div style={{ height: '150px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Pill size={40} color="#64748b" />
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.25rem', textTransform: 'uppercase', fontWeight: '600' }}>{med.type}</div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 'bold', color: '#0f172a' }}>{med.name}</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#0ea5e9' }}>₹{med.price}</span>
                            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => addToCart(med)}>
                                Add +
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default Pharmacy;
