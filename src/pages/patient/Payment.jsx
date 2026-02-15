import React, { useState } from 'react';
import { CreditCard, CheckCircle, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
        setProcessing(false);
        setSuccess(true);
        setTimeout(() => {
            navigate('/patient/dashboard');
        }, 2000);
    }, 2000);
  };

  if (success) {
      return (
          <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
              <div style={{ width: '80px', height: '80px', background: '#d1fae5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', marginBottom: '1.5rem' }}>
                  <CheckCircle size={40} />
              </div>
              <h1 style={{ color: '#0f172a', marginBottom: '0.5rem', fontSize: '2rem', fontWeight: 'bold' }}>Payment Successful!</h1>
              <p style={{ color: '#10b981' }}>Your order has been placed. Redirecting...</p>
          </div>
      );
  }

  return (
    <div style={{ paddingTop: '8rem', minHeight: '100vh', background: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center', paddingBottom: '2rem' }}>
      <div className="card animate-fade-in" style={{ maxWidth: '500px', width: '100%', height: 'fit-content', background: 'white', border: '1px solid #e2e8f0', padding: '2.5rem' }}>
        
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#0f172a', fontSize: '1.5rem', fontWeight: 'bold' }}>
            <ShieldCheck size={28} color="#0ea5e9" /> Secure Payment
        </h2>

        {/* Order Summary */}
        <div style={{ background: '#f1f5f9', padding: '1.5rem', borderRadius: '0.75rem', marginBottom: '2rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: '#64748b' }}>
                <span>Medical Bill</span>
                <span style={{ color: '#0f172a' }}>₹450.00</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: '#64748b' }}>
                <span>Delivery Fee</span>
                <span style={{ color: '#0f172a' }}>₹40.00</span>
            </div>
            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginTop: '0.5rem', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', color: '#0f172a', fontSize: '1.125rem' }}>
                <span>Total Amount</span>
                <span style={{ fontSize: '1.25rem', color: '#0ea5e9' }}>₹490.00</span>
            </div>
        </div>

        {/* Payment Form */}
        <form onSubmit={(e) => { e.preventDefault(); handlePay(); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#64748b' }}>Card Number</label>
                <div style={{ position: 'relative' }}>
                    <CreditCard size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                    <input className="input" placeholder="0000 0000 0000 0000" style={{ paddingLeft: '3rem' }} required />
                </div>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#64748b' }}>Expiry</label>
                    <input className="input" placeholder="MM/YY" required />
                </div>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#64748b' }}>CVV</label>
                    <input className="input" type="password" placeholder="123" required />
                </div>
            </div>
            
            <button className="btn btn-primary" style={{ padding: '1rem', marginTop: '1rem', width: '100%', fontSize: '1.125rem', fontWeight: 'bold' }} disabled={processing}>
                {processing ? 'Processing Securely...' : 'Pay ₹490.00'}
            </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem', color: '#64748b' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={14} /> Encrypted by 256-bit SSL. Your data is safe.
            </span>
        </p>

      </div>
    </div>
  );
};

export default Payment;
