import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, ArrowLeft, User, MessageSquare } from 'lucide-react';

const AppointmentBooking = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const doctor = state?.doctor;

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1);

  if (!doctor) {
      return <div style={{paddingTop: '100px', textAlign: 'center'}}>Loading or Invalid Request...</div>
  }

  const handleConfirm = async () => {
    if (!selectedDate || !selectedSlot) return alert("Please select date and time");

    const user = JSON.parse(localStorage.getItem('user'));
    setLoading(true);

    try {
        const res = await fetch('http://localhost:5000/api/appointments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: user.id,
                doctorId: doctor.id,
                date: selectedDate,
                time: selectedSlot,
                symptoms
            })
        });
        
        if (res.ok) {
            setSuccess(true);
            setTimeout(() => {
                navigate('/patient/dashboard');
            }, 2500);
        } else {
            alert("Booking failed");
        }
    } catch (e) {
        console.error(e);
        alert("Server error");
    } finally {
        setLoading(false);
    }
  };

  if (success) {
      return (
          <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0ea5e9 0%, #00d4ff 100%)', paddingTop: '8rem' }}>
              <div className="animate-fade-in" style={{ textAlign: 'center' }}>
                  <CheckCircle size={120} color="white" style={{ marginBottom: '2rem', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.2))' }} />
                  <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '1rem' }}>Appointment Booked!</h2>
                  <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.9)' }}>You'll receive a confirmation email shortly</p>
              </div>
          </div>
      )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)', paddingTop: '8rem', paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ padding: '0 2rem', marginBottom: '3rem' }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            color: '#0ea5e9',
            fontSize: '1rem',
            fontWeight: '500',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateX(-4px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateX(0)'}
        >
          <ArrowLeft size={20} /> Back
        </button>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        {/* Main Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem', alignItems: 'start' }}>
          
          {/* Doctor Info - Left Side */}
          <div style={{ position: 'sticky', top: '120px' }}>
            <div style={{
              background: 'white',
              borderRadius: '1.5rem',
              padding: '2rem',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.1)',
              overflow: 'hidden',
              border: '1px solid rgba(14, 165, 233, 0.1)'
            }}>
              {/* Doctor Image */}
              <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  style={{ 
                    width: '140px', 
                    height: '140px', 
                    borderRadius: '50%', 
                    objectFit: 'cover',
                    border: '4px solid #0ea5e9',
                    boxShadow: '0 10px 30px rgba(14, 165, 233, 0.2)'
                  }} 
                />
              </div>

              {/* Doctor Details */}
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.5rem' }}>{doctor.name}</h2>
                <p style={{ color: '#0ea5e9', fontWeight: '600', marginBottom: '0.75rem' }}>{doctor.specialization}</p>
                <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.5rem' }}>{doctor.hospital}</p>
                
                <div style={{ background: '#f0f9ff', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1rem' }}>
                  <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>CONSULTATION FEE</p>
                  <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0ea5e9' }}>₹{doctor.fees}</p>
                </div>
              </div>

              {/* Info Pills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: '#f1f5f9', borderRadius: '0.75rem' }}>
                  <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={16} color="#0ea5e9" />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>CONSULTATION TIME</p>
                    <p style={{ fontSize: '0.95rem', fontWeight: '500', color: '#0f172a' }}>30 Minutes</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: '#f1f5f9', borderRadius: '0.75rem' }}>
                  <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Calendar size={16} color="#0ea5e9" />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>AVAILABILITY</p>
                    <p style={{ fontSize: '0.95rem', fontWeight: '500', color: '#0f172a' }}>Mon - Fri</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form - Right Side */}
          <div>
            <div style={{
              background: 'white',
              borderRadius: '1.5rem',
              padding: '2.5rem',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.1)',
              border: '1px solid rgba(14, 165, 233, 0.1)'
            }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.5rem' }}>Schedule Your Appointment</h3>
              <p style={{ color: '#64748b', marginBottom: '2rem' }}>Complete the steps below to book your consultation</p>

              {/* Step Indicator */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '20px', left: '0', right: '0', height: '2px', background: '#e2e8f0', zIndex: 0 }}></div>
                <div style={{ position: 'absolute', top: '20px', left: '0', width: `${(step - 1) * 50}%`, height: '2px', background: '#0ea5e9', transition: 'width 0.3s', zIndex: 1 }}></div>
                
                {[1, 2, 3].map(s => (
                  <div key={s} style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: step >= s ? '#0ea5e9' : '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '1rem',
                      margin: '0 auto 0.5rem'
                    }}>
                      {s}
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>
                      {s === 1 ? 'DATE & TIME' : s === 2 ? 'SYMPTOMS' : 'CONFIRM'}
                    </p>
                  </div>
                ))}
              </div>

              {/* Form Content */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                
                {/* Step 1: Date & Time */}
                {step === 1 && (
                  <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontWeight: '600', color: '#0f172a' }}>
                        <Calendar size={18} color="#0ea5e9" />
                        Select Date
                      </label>
                      <input 
                        type="date" 
                        value={selectedDate} 
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        style={{
                          width: '100%',
                          padding: '1rem',
                          borderRadius: '0.75rem',
                          border: '2px solid #e2e8f0',
                          fontSize: '1rem',
                          color: '#0f172a',
                          background: '#f8fafc',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontWeight: '600', color: '#0f172a' }}>
                        <Clock size={18} color="#0ea5e9" />
                        Select Time Slot
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.75rem' }}>
                        {doctor.available_slots.map(slot => (
                          <button 
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            style={{
                              padding: '1rem 1.25rem',
                              borderRadius: '0.75rem',
                              fontSize: '0.95rem',
                              fontWeight: '600',
                              cursor: 'pointer',
                              transition: 'all 0.2s',
                              border: selectedSlot === slot ? '2px solid #0ea5e9' : '2px solid #e2e8f0',
                              background: selectedSlot === slot ? '#0ea5e9' : '#f8fafc',
                              color: selectedSlot === slot ? 'white' : '#0f172a',
                              boxShadow: selectedSlot === slot ? '0 10px 20px rgba(14, 165, 233, 0.3)' : 'none'
                            }}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={() => selectedDate && selectedSlot && setStep(2)}
                      disabled={!selectedDate || !selectedSlot}
                      style={{
                        padding: '1rem 2rem',
                        borderRadius: '0.75rem',
                        border: 'none',
                        background: selectedDate && selectedSlot ? '#0ea5e9' : '#cbd5e1',
                        color: 'white',
                        fontWeight: '600',
                        fontSize: '1rem',
                        cursor: selectedDate && selectedSlot ? 'pointer' : 'not-allowed',
                        transition: 'all 0.2s',
                        marginTop: '1rem'
                      }}
                      onMouseEnter={(e) => {
                        if (selectedDate && selectedSlot) e.target.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                      Continue → 
                    </button>
                  </div>
                )}

                {/* Step 2: Symptoms */}
                {step === 2 && (
                  <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontWeight: '600', color: '#0f172a' }}>
                        <MessageSquare size={18} color="#0ea5e9" />
                        Describe Your Symptoms
                      </label>
                      <textarea 
                        value={symptoms}
                        onChange={(e) => setSymptoms(e.target.value)}
                        placeholder="Tell the doctor about your symptoms, medical history, allergies, or any other relevant information..."
                        style={{
                          width: '100%',
                          padding: '1rem',
                          borderRadius: '0.75rem',
                          border: '2px solid #e2e8f0',
                          fontSize: '1rem',
                          color: '#0f172a',
                          background: '#f8fafc',
                          minHeight: '120px',
                          fontFamily: 'inherit',
                          resize: 'vertical',
                          transition: 'all 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                      />
                      <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>This information will help the doctor prepare for your consultation</p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button 
                        onClick={() => setStep(1)}
                        style={{
                          flex: 1,
                          padding: '1rem',
                          borderRadius: '0.75rem',
                          border: '2px solid #e2e8f0',
                          background: '#f8fafc',
                          color: '#0f172a',
                          fontWeight: '600',
                          fontSize: '1rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.background = '#e2e8f0'}
                        onMouseLeave={(e) => e.target.style.background = '#f8fafc'}
                      >
                        ← Back
                      </button>
                      <button 
                        onClick={() => setStep(3)}
                        style={{
                          flex: 1,
                          padding: '1rem',
                          borderRadius: '0.75rem',
                          border: 'none',
                          background: '#0ea5e9',
                          color: 'white',
                          fontWeight: '600',
                          fontSize: '1rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Review & Confirm */}
                {step === 3 && (
                  <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ background: '#f0f9ff', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #bae6fd' }}>
                      <h4 style={{ fontWeight: '600', color: '#0f172a', marginBottom: '1rem', fontSize: '1rem' }}>Appointment Summary</h4>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid #bae6fd' }}>
                          <span style={{ color: '#64748b' }}>Doctor</span>
                          <span style={{ fontWeight: '600', color: '#0f172a' }}>{doctor.name}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid #bae6fd' }}>
                          <span style={{ color: '#64748b' }}>Date</span>
                          <span style={{ fontWeight: '600', color: '#0f172a' }}>{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid #bae6fd' }}>
                          <span style={{ color: '#64748b' }}>Time</span>
                          <span style={{ fontWeight: '600', color: '#0f172a' }}>{selectedSlot}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', fontSize: '1.125rem', fontWeight: 'bold', color: '#0ea5e9' }}>
                          <span>Total Amount</span>
                          <span>₹{doctor.fees}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button 
                        onClick={() => setStep(2)}
                        style={{
                          flex: 1,
                          padding: '1rem',
                          borderRadius: '0.75rem',
                          border: '2px solid #e2e8f0',
                          background: '#f8fafc',
                          color: '#0f172a',
                          fontWeight: '600',
                          fontSize: '1rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.background = '#e2e8f0'}
                        onMouseLeave={(e) => e.target.style.background = '#f8fafc'}
                      >
                        ← Back
                      </button>
                      <button 
                        onClick={handleConfirm}
                        disabled={loading}
                        style={{
                          flex: 1,
                          padding: '1rem',
                          borderRadius: '0.75rem',
                          border: 'none',
                          background: loading ? '#cbd5e1' : '#0ea5e9',
                          color: 'white',
                          fontWeight: '600',
                          fontSize: '1rem',
                          cursor: loading ? 'not-allowed' : 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          if (!loading) e.target.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                      >
                        {loading ? 'Confirming...' : 'Confirm Booking'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          [style*="grid-template-columns: 1fr 1.2fr"] {
            grid-template-columns: 1fr !important;
          }
          [style*="position: sticky"] {
            position: relative !important;
            top: auto !important;
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AppointmentBooking;
