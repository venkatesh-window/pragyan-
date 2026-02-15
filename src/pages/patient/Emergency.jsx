import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, AlertTriangle, ShieldCheck } from 'lucide-react';

const Emergency = () => {
  const [status, setStatus] = useState('idle'); // idle, locating, dispatching, onway
  const [timeLeft, setTimeLeft] = useState(0); 
  const [location, setLocation] = useState(null);

  const handleSOS = () => {
    setStatus('locating');
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            setLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
            // Simulate server dispatch delay after location found
            setTimeout(() => {
                setStatus('dispatching');
                setTimeout(() => {
                    setStatus('onway');
                    setTimeLeft(8);
                }, 2000);
            }, 1000);
        }, (err) => {
            console.error("Geo Error:", err);
            // Fallback for demo if permission denied
            setStatus('dispatching');
            setTimeout(() => setStatus('onway'), 2000);
            setTimeLeft(8); 
        });
    } else {
        // Fallback
        setStatus('dispatching');
        setTimeout(() => setStatus('onway'), 2000);
        setTimeLeft(8); 
    }
  };

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
       
       {/* Map Background (Mock) */}
       <div style={{ flex: 1, position: 'relative', background: '#f1f5f9', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle, #94a3b8 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          {/* Back Button */}
          <div className="container" style={{ position: 'relative', zIndex: 11, paddingTop: '2rem' }}>
              <Link to="/patient/dashboard" className="btn btn-outline" style={{ background: 'white', color: '#0f172a' }}>← Back to Dashboard</Link>
          </div>

          {/* Central content overlay */}
          <div className="container" style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '-4rem' }}>
             
             {status === 'idle' && (
               <div className="card animate-fade-in" style={{ textAlign: 'center', maxWidth: '500px', border: '2px solid var(--danger-color)', boxShadow: '0 0 50px rgba(239, 68, 68, 0.2)' }}>
                 <div style={{ width: '80px', height: '80px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                   <AlertTriangle size={40} />
                 </div>
                 <h1 style={{ color: 'var(--danger-color)', marginBottom: '1rem', fontSize: '2rem', fontWeight: 'bold' }}>Emergency SOS</h1>
                 <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                   Pressing this button will instantly share your location with the nearest ambulance and hospital emergency unit.
                 </p>
                 <button 
                   onClick={handleSOS}
                   className="btn" 
                   style={{ 
                     background: 'var(--danger-color)', 
                     color: 'white', 
                     padding: '1.5rem 3rem', 
                     fontSize: '1.5rem', 
                     fontWeight: 'bold',
                     borderRadius: '9999px',
                     boxShadow: '0 0 0 10px rgba(239, 68, 68, 0.2)',
                     animation: 'pulse 2s infinite',
                     border: 'none',
                     cursor: 'pointer'
                   }}
                 >
                   TAP FOR AMBULANCE
                 </button>
               </div>
             )}

             {status !== 'idle' && (
                <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
                   {status === 'locating' && <h2 style={{ fontSize: '1.5rem', color: '#0f172a' }}>🛰️ Locating GPS Coordinates...</h2>}
                   {status === 'dispatching' && <h2 style={{ fontSize: '1.5rem', color: '#0f172a' }}>🚑 Contacting Nearest Unit...</h2>}
                   {status === 'onway' && (
                     <div>
                       {location && (
                           <div style={{ fontSize: '0.8rem', background: '#e2e8f0', padding: '0.5rem', borderRadius: '0.5rem', marginBottom: '1rem', display: 'inline-block', color: '#64748b' }}>
                               📍 Real GPS: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                           </div>
                       )}
                       
                       <div style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#d1fae5', color: '#10b981', display: 'inline-block', borderRadius: '50px', fontWeight: '700', marginBottom: '1.5rem', border: '1px solid #a7f3d0' }}>
                         <ShieldCheck size={16} style={{ display: 'inline', marginRight: '5px' }} /> DISPATCHED
                       </div>
                       <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem', fontWeight: 'bold', color: '#0f172a' }}>{timeLeft} Minutes</h2>
                       <p style={{ color: '#64748b', marginBottom: '2rem' }}>Estimated Arrival Time</p>
                       
                       <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '1rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>
                             <div style={{ width: '50px', height: '50px', background: '#cbd5e1', borderRadius: '50%' }}></div>
                             <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: '700', color: '#0f172a' }}>Unit #402 - Apollo Advanced Life Support</div>
                                <div style={{ fontSize: '0.9rem', color: '#64748b' }}>Driver: Rajesh (4.9 ⭐)</div>
                             </div>
                             <button className="btn btn-primary" style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Phone size={20} />
                             </button>
                          </div>
                       </div>
                       
                       <div style={{ marginTop: '2rem' }}>
                         <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Share live status with family</p>
                       </div>
                     </div>
                   )}
                </div>
             )}

          </div>
       </div>

       <style>{`
         @keyframes pulse {
           0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
           70% { box-shadow: 0 0 0 20px rgba(239, 68, 68, 0); }
           100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
         }
       `}</style>
    </div>
  );
};

export default Emergency;
