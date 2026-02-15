import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, Calendar, Clock } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';


const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch doctors", err);
        setLoading(false);
      });
  }, []);

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBook = (doctor) => {
    // In a real app flexible routing, here we verify auth first
    const user = localStorage.getItem('user');
    if (!user) {
        alert("Please login to book appointments");
        navigate('/login');
        return;
    }
    // Navigate to booking page (we can create a modal or page, let's do a simple alert for now or a new page)
    // Let's CREATE a booking page next.
    navigate(`/book-appointment/${doctor.id}`, { state: { doctor } });
  };

  return (
    <div style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container">
        {/* Back Button */}
        <div style={{ marginBottom: '2rem' }}>
             <Link to="/patient/dashboard" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', fontSize: '0.875rem' }}>
               ← Back to Dashboard
             </Link>
        </div>

        {/* Search Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', marginBottom: '4rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0f172a' }}>Find the Best Doctors Near You</h1>
          <p style={{ color: '#64748b', maxWidth: '40rem', fontSize: '1.125rem' }}>
            Search for specialists, hospitals, or specific treatments. Book appointments instantly.
          </p>
          
          <div style={{ width: '100%', maxWidth: '36rem', position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            <input 
              type="text" 
              placeholder="Search doctors, specialities, symptoms..." 
              className="input"
              style={{ paddingLeft: '3rem', paddingRight: '1rem', height: '3.5rem', borderRadius: '50px', background: 'white', borderColor: '#e2e8f0', color: '#0f172a', boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.05)' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-primary" style={{ position: 'absolute', right: '0.5rem', top: '0.5rem', padding: '0.5rem 1.5rem', height: '2.5rem', fontSize: '0.875rem' }}>Search</button>
          </div>
        </div>

        {/* Doctors Grid */}
        {loading ? (
          <p className="text-center" style={{ color: '#64748b' }}>Loading specialists...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {filteredDoctors.map(doctor => (
              <div key={doctor.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', background: 'white', border: '1px solid #e2e8f0' }}>
                <div style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'start', borderBottom: '1px solid #e2e8f0', background: '#f0f9ff' }}>
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    style={{ width: '5rem', height: '5rem', borderRadius: '50%', objectFit: 'cover', background: '#e0f2fe', border: '2px solid #bae6fd' }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#0f172a' }}>{doctor.name}</h3>
                    <p style={{ color: '#0ea5e9', fontWeight: '500', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{doctor.specialization}</p>
                    <p style={{ color: '#64748b', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={12} /> {doctor.hospital}
                    </p>
                  </div>
                </div>
                
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '0.875rem' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 'bold', color: '#d97706', background: '#fef3c7', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                       <Star size={14} fill="#d97706" /> {doctor.rating}
                     </div>
                     <div style={{ color: '#64748b' }}>{doctor.experience} yrs exp</div>
                   </div>
                   
                   <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                      {doctor.available_slots.slice(0, 3).map(slot => (
                        <span key={slot} style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: '#e0f2fe', borderRadius: '4px', border: '1px solid #bae6fd', color: '#0284c7' }}>
                          {slot}
                        </span>
                      ))}
                      {doctor.available_slots.length > 3 && <span style={{ fontSize: '0.75rem', color: '#64748b', paddingTop: '0.25rem' }}>+{doctor.available_slots.length - 3} more</span>}
                   </div>

                   <button 
                     onClick={() => handleBook(doctor)}
                     className="btn btn-primary w-full" 
                     style={{ marginTop: 'auto', borderRadius: '0.5rem' }}
                   >
                     Book Appointment
                   </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;
