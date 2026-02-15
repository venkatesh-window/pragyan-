import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, User, FileText, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(() => !!localStorage.getItem('user'));

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
       const u = JSON.parse(userStr);
       // Mocking API call if server is down or returns empty for demo, 
       // but keeping the fetch logic for real implementation
       fetch(`http://localhost:5000/api/appointments/${u.id}`)
          .then(res => res.json())
          .then(data => {
              setAppointments(data);
              setLoading(false);
          })
          .catch(err => {
              console.error(err);
              setLoading(false);
          });
    }
  }, []);

  return (
    <div style={{ paddingTop: '8rem', minHeight: '100vh', background: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a' }}>My Appointments</h1>
            <p style={{ color: '#64748b' }}>Manage your upcoming and past visits.</p>
          </div>
          <Link to="/doctors" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} /> New Appointment
          </Link>
        </div>

        {/* Filters (Visual only for MVP) */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            <button className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>All</button>
            <button className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem', color: '#64748b' }}>Upcoming</button>
             <button className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem', color: '#64748b' }}>Completed</button>
        </div>

        {loading ? (
             <p style={{ textAlign: 'center', color: '#64748b' }}>Loading records...</p>
        ) : appointments.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '4rem', background: 'white', border: '1px solid #e2e8f0' }}>
                <Calendar size={48} style={{ margin: '0 auto 1rem', color: '#64748b' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.5rem' }}>No appointments found</h3>
                <p style={{ marginBottom: '1.5rem', color: '#64748b' }}>You haven't booked any consultations yet.</p>
                <Link to="/doctors" className="btn btn-primary">Book Now</Link>
            </div>
        ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {appointments.map(apt => (
                    <div key={apt.id} className="card animate-fade-in" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', background: 'white', border: '1px solid #e2e8f0', padding: '1.5rem' }}>
                         <div style={{ 
                             display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
                             padding: '1rem 1.5rem', background: '#f1f5f9', borderRadius: '1rem',
                             minWidth: '100px', border: '1px solid #e2e8f0'
                         }}>
                             <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>
                                 {new Date(apt.date).toLocaleString('default', { month: 'short' })}
                             </span>
                             <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0ea5e9' }}>
                                 {new Date(apt.date).getDate()}
                             </span>
                             <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
                                 {new Date(apt.date).getFullYear()}
                             </span>
                         </div>
                         
                         <div style={{ flex: 1 }}>
                             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                                 <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a' }}>{apt.doctor_name}</h3>
                                 <span style={{ 
                                     padding: '0.25rem 0.75rem', 
                                     borderRadius: '50px', 
                                     fontSize: '0.85rem', 
                                     fontWeight: '600',
                                     background: apt.status === 'confirmed' ? '#d1fae5' : '#f1f5f9',
                                     color: apt.status === 'confirmed' ? '#10b981' : '#64748b',
                                     border: apt.status === 'confirmed' ? '1px solid #a7f3d0' : '1px solid #e2e8f0'
                                 }}>
                                     {apt.status.toUpperCase()}
                                 </span>
                             </div>
                             
                             <p style={{ color: '#0ea5e9', fontWeight: '500', marginBottom: '0.5rem' }}>
                                 {apt.specialization} • {apt.hospital}
                             </p>
                             
                             <div style={{ display: 'flex', gap: '1.5rem', color: '#64748b', fontSize: '0.875rem' }}>
                                 <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={16} /> {apt.time}</span>
                                 <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><FileText size={16} /> Offline Consultation</span>
                             </div>
                         </div>
                    </div>
                ))}
            </div>
        )}

      </div>
    </div>
  );
};

export default Appointments;
