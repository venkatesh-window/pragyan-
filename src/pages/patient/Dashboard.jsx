import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, Calendar, Activity, Pill, User, Settings, 
  MapPin, Clock, Phone, AlertCircle 
} from 'lucide-react';

const Dashboard = () => {
  const [user, setUser] = React.useState(null);
  const [appointments, setAppointments] = React.useState([]);
  const [prescriptions, setPrescriptions] = React.useState([]);
  
  // Profile Modal State
  const [showProfile, setShowProfile] = React.useState(false);
  const [profileData, setProfileData] = React.useState({});

  // Family State
  const [familyMembers, setFamilyMembers] = React.useState([]);
  const [newMemberName, setNewMemberName] = React.useState('');
  const [showAddFamily, setShowAddFamily] = React.useState(false);

  React.useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
       const u = JSON.parse(userStr);
       setUser(u);
       setProfileData(u); // Init profile data
       
       // Load family
       const storedFam = JSON.parse(localStorage.getItem('family_members') || '[]');
       if (storedFam.length === 0) {
           // Default mock family for demo if empty
           const defaults = [
               { id: 1, name: 'Jane Doe', relation: 'Wife' },
               { id: 2, name: 'Baby Tom', relation: 'Son' }
           ];
           setFamilyMembers(defaults);
           localStorage.setItem('family_members', JSON.stringify(defaults));
       } else {
           setFamilyMembers(storedFam);
       }

       // Fetch appointments
       fetch(`http://localhost:5000/api/appointments/${u.id}`)
          .then(res => res.json())
          .then(data => setAppointments(data))
          .catch(err => console.error(err));
          
       // Check for prescriptions
       const rx = JSON.parse(localStorage.getItem('prescriptions') || '[]');
       setPrescriptions(rx);
    }
  }, []);

  const handleUpdateProfile = (e) => {
      e.preventDefault();
      // Update local storage simulation
      localStorage.setItem('user', JSON.stringify({...user, ...profileData}));
      setUser(profileData);
      setShowProfile(false);
      alert("Profile updated successfully!");
  };

  const handleAddFamily = (e) => {
      e.preventDefault();
      if (!newMemberName) return;
      const newMember = { id: Date.now(), name: newMemberName, relation: 'Family' };
      const updated = [...familyMembers, newMember];
      setFamilyMembers(updated);
      localStorage.setItem('family_members', JSON.stringify(updated));
      setNewMemberName('');
      setShowAddFamily(false);
  };

  return (
    <div style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh', position: 'relative', backgroundColor: '#f8fafc' }}>
        
      {/* Profile Modal Overlay */}
      {showProfile && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backdropFilter: 'blur(4px)' }}>
              <div className="card" style={{ width: '100%', maxWidth: '32rem', background: 'white', borderColor: '#e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>Edit Profile</h2>
                      <button onClick={() => setShowProfile(false)} style={{ color: '#64748b', background: 'none', border: 'none', cursor: 'pointer' }}><Settings size={20} /></button>
                  </div>
                  <form onSubmit={handleUpdateProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#334155' }}>Full Name</label>
                          <input className="input" value={profileData.name || ''} onChange={e => setProfileData({...profileData, name: e.target.value})} />
                      </div>
                      <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#334155' }}>Email</label>
                          <input className="input" style={{ opacity: 0.5, cursor: 'not-allowed' }} value={profileData.email || ''} disabled />
                      </div>
                      <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#334155' }}>Phone</label>
                          <input className="input" value={profileData.phone || ''} onChange={e => setProfileData({...profileData, phone: e.target.value})} />
                      </div>
                      <button className="btn btn-primary" style={{ marginTop: '1rem' }}>Save Changes</button>
                  </form>
              </div>
          </div>
      )}

      <div className="container">
        {/* Welcome Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem', fontWeight: 'bold', color: '#0f172a' }}>Hello, <span style={{ color: '#0ea5e9' }}>{user ? user.name.split(' ')[0] : 'Guest'}</span> </h1>
            <p style={{ color: '#64748b', fontSize: '1.125rem' }}>How are you feeling today?</p>
          </div>
          <button onClick={() => setShowProfile(true)} className="btn btn-outline" style={{ borderRadius: '9999px', padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            <User size={18} style={{ marginRight: '0.5rem' }} /> Profile
          </button>
        </div>

     

        {/* Prescription Alert */}
        {prescriptions.length > 0 && (
                    <div className="card animate-fade-in" style={{ marginBottom: '2rem', borderLeft: '4px solid #0ea5e9', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ padding: '0.75rem', background: '#bae6fd', borderRadius: '9999px' }}>
                        <Pill size={24} style={{ color: '#0ea5e9' }} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.25rem', color: '#0f172a' }}>New Prescription Received</h3>
                        <p style={{ color: '#0ea5e9', fontSize: '0.875rem' }}>From {prescriptions[0].doctor} • {prescriptions[0].date}</p>
                    </div>
                </div>
                <Link to="/pharmacy" className="btn btn-primary" style={{ fontSize: '0.875rem', padding: '0.5rem 1.5rem' }}>Order Now</Link>
            </div>
        )}

        {/* Dashboard Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          {/* Quick Actions & Family */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Quick Actions */}
            <div className="card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#0f172a' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                <Link to="/pharmacy"><ActionButton icon={<Pill size={24} />} label="Order Meds" color="#0ea5e9" bg="#e0f2fe" /></Link>
                <Link to="/doctors"><ActionButton icon={<Calendar size={24} />} label="Book Slot" color="#10b981" bg="#d1fae5" /></Link>
                <Link to="/emergency"><ActionButton icon={<Phone size={24} />} label="Ambulance" color="#ef4444" bg="rgba(239, 68, 68, 0.1)" /></Link>
                <Link to="/records"><ActionButton icon={<Activity size={24} />} label="Records" color="#f472b6" bg="rgba(244, 114, 182, 0.1)" /></Link>
              </div>
            </div>

            {/* Family Members */}
             <div className="card" style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                 <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a' }}>Family</h3>
                 <button onClick={() => setShowAddFamily(!showAddFamily)} style={{ width: '2rem', height: '2rem', borderRadius: '50%', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', color: '#0f172a', cursor: 'pointer' }}>
                    {showAddFamily ? '-' : '+'}
                 </button>
              </div>
              
              {showAddFamily && (
                  <form onSubmit={handleAddFamily} className="animate-fade-in" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                      <input 
                        className="input" 
                        style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
                        placeholder="Name..." 
                        value={newMemberName}
                        onChange={e => setNewMemberName(e.target.value)}
                        autoFocus
                      />
                      <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Add</button>
                  </form>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                 {familyMembers.map(mem => (
                     <FamilyMember key={mem.id} name={mem.name} relation={mem.relation} />
                 ))}
                 {familyMembers.length === 0 && <p style={{ color: '#64748b', fontSize: '0.875rem', fontStyle: 'italic' }}>No family members added.</p>}
              </div>
            </div>
          </div>

          {/* Upcoming Appointments */}
            <div className="card" style={{ gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a' }}>Upcoming Appointments</h3>
              <Link to="/appointments" style={{ color: '#0ea5e9', fontWeight: '600', fontSize: '0.875rem' }}>View All</Link>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {appointments.length === 0 && <p style={{ color: '#64748b', textAlign: 'center', padding: '2rem 0', fontStyle: 'italic' }}>No upcoming appointments scheduled.</p>}
              {appointments.map(apt => (
                  <div key={apt.id} style={{ display: 'flex', gap: '1rem', padding: '1rem', borderRadius: '0.75rem', background: '#f8fafc', border: '1px solid #e2e8f0', transition: 'background 0.2s' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', padding: '0 1rem', background: '#e2e8f0', borderRadius: '0.5rem', border: '1px solid #cbd5e1', minWidth: '4rem', justifyContent: 'center' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase' }}>
                           {new Date(apt.date).toLocaleString('default', { month: 'short' })}
                      </span>
                      <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0ea5e9' }}>
                           {new Date(apt.date).getDate()}
                      </span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontWeight: 'bold', fontSize: '1.125rem', color: '#0f172a' }}>{apt.doctor_name}</h4>
                      <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>{apt.specialization} • {apt.hospital}</p>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: '#475569', fontWeight: '500' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={12} /> {apt.time}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={12} /> 2.5 km away</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                        {apt.status}
                      </span>
                    </div>
                  </div>
              ))}
            </div>
            <style>{`
                @media (max-width: 1024px) {
                    .card[style*="grid-column: span 2"] { grid-column: span 1 !important; }
                }
            `}</style>
          </div>
        </div>
      </div>

      {/* Floating Emergency Button */}
      <Link to="/emergency" className="btn btn-danger" style={{ 
          position: 'fixed', 
          bottom: '2rem', 
          right: '2rem', 
          zIndex: 50, 
          borderRadius: '9999px', 
          padding: '1rem 1.5rem', 
          fontSize: '1.125rem', 
          fontWeight: 'bold', 
          boxShadow: '0 20px 25px -5px rgba(239, 68, 68, 0.4)', 
          animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
      }}>
        <AlertCircle size={24} /> Emergency SOS
      </Link>
      <style>{`
        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: .9; transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

const ActionButton = ({ icon, label, color, bg }) => (
  <button style={{ 
      width: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      gap: '0.5rem', 
      padding: '1rem', 
      borderRadius: '0.75rem', 
      transition: 'all 0.2s', 
      background: bg, 
      color: color, 
      border: 'none', 
      cursor: 'pointer' 
  }}
  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
  >
    {icon}
    <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{label}</span>
  </button>
);

const FamilyMember = ({ name, relation }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid transparent', transition: 'border-color 0.2s', background: '#f1f5f9' }}
    onMouseOver={(e) => e.currentTarget.style.borderColor = '#cbd5e1'}
    onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
  >
    <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <User size={20} style={{ color: '#94a3b8' }} />
    </div>
    <div>
      <div style={{ fontWeight: '600', color: '#e2e8f0' }}>{name}</div>
      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{relation}</div>
    </div>
  </div>
);

export default Dashboard;
