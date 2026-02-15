import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, Clipboard, CheckCircle, Plus, Pill, Sparkles, 
  Search, Bell, Activity, Clock, ChevronRight, LogOut, Settings,
  AlertTriangle, FileText, X, MessageSquare, Stethoscope
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const defaultPatients = [
  { id: 1, name: 'Alice Wonderland', age: 28, gender: 'Female', time: '10:00 AM', issue: 'High fever and severe headache since yesterday. Breathing difficulty.', severity: 'High', status: 'Waiting', phone: '+91 98765 43210', medicalHistory: ['Asthma', 'Allergy to Penicillin'] },
  { id: 2, name: 'Bob Builder', age: 35, gender: 'Male', time: '10:30 AM', issue: 'Chronic back pain, unable to sit for long hours.', severity: 'Medium', status: 'Waiting', phone: '+91 98765 43211', medicalHistory: ['Hypertension'] },
  { id: 3, name: 'Charlie Green', age: 42, gender: 'Male', time: '11:00 AM', issue: 'Routine cardiac checkup. BP fluctuations.', severity: 'Low', status: 'Checked In', phone: '+91 98765 43212', medicalHistory: ['Diabetes Type 2', 'High Cholesterol'] },
  { id: 4, name: 'Diana Prince', age: 29, gender: 'Female', time: '11:15 AM', issue: 'Migraine and light sensitivity.', severity: 'Medium', status: 'Waiting', phone: '+91 98765 43213', medicalHistory: ['Frequent Migraines'] }
];

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false);

  const stats = {
    total: patients.length,
    critical: patients.filter(p => p.severity === 'High').length,
    waiting: patients.filter(p => p.status === 'Waiting').length,
    treated: patients.filter(p => p.status === 'Completed').length
  };

  useEffect(() => {
    const storedQueue = JSON.parse(localStorage.getItem('doctor_queue') || '[]');
    let finalQueue = storedQueue;
    if (storedQueue.length === 0) {
      finalQueue = defaultPatients;
      localStorage.setItem('doctor_queue', JSON.stringify(defaultPatients));
    }
    
    const severityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
    finalQueue.sort((a, b) => severityWeight[b.severity] - severityWeight[a.severity]);
    
    setPatients(finalQueue);
  }, []);

  const handlePrescribe = (e) => {
    e.preventDefault();
    const newPrescription = {
      id: Date.now(),
      doctor: 'Dr. Sarah Smith',
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      date: new Date().toLocaleDateString(),
      medicines: ['Paracetamol 500mg (1-0-1)', 'Vitamin C (0-1-0)'], 
      status: 'pending'
    };
    
    const existing = JSON.parse(localStorage.getItem('prescriptions') || '[]');
    localStorage.setItem('prescriptions', JSON.stringify([newPrescription, ...existing]));
    
    const updatedPatients = patients.map(p => 
      p.id === selectedPatient.id ? { ...p, status: 'Completed' } : p
    );
    setPatients(updatedPatients);
    localStorage.setItem('doctor_queue', JSON.stringify(updatedPatients));
    
    alert(`Prescription sent to ${selectedPatient.name} successfully!`);
    setShowPrescriptionForm(false);
    setSelectedPatient(null);
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Left Sidebar */}
      <aside style={{ width: '100%', maxWidth: '280px', borderRight: '1px solid #e2e8f0', background: 'white', padding: '2rem 1.5rem', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #0ea5e9, #0284c7)', borderRadius: '0.75rem', padding: '0.6rem', display: 'flex' }}>
             <Activity size={24} style={{ color: 'white' }} />
          </div>
          <h1 style={{ margin: 0, fontSize: '1.3rem', fontWeight: '800', color: '#0f172a' }}>MediCare</h1>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '3rem' }}>
          <div style={{ padding: '0.75rem 1rem', borderRadius: '0.75rem', background: '#f0f9ff', color: '#0ea5e9', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Users size={18} /> Patient Queue
          </div>
          <div style={{ padding: '0.75rem 1rem', borderRadius: '0.75rem', color: '#64748b', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s' }}>Calendar</div>
          <div style={{ padding: '0.75rem 1rem', borderRadius: '0.75rem', color: '#64748b', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s' }}>Settings</div>
        </nav>

        <button onClick={() => navigate('/')} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', background: 'white', color: '#64748b', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: 'auto' }}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', margin: 0, color: '#0f172a' }}>Doctor Dashboard</h2>
            <p style={{ color: '#64748b', margin: '0.5rem 0 0 0' }}>Dr. Sarah Smith • Cardiologist</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ position: 'relative', cursor: 'pointer' }}>
               <Bell size={24} color="#64748b" />
               <span style={{ position: 'absolute', top: -6, right: -6, width: '10px', height: '10px', background: '#ef4444', borderRadius: '50%', border: '2px solid white' }}></span>
            </div>
            <img src="https://ui-avatars.com/api/?name=Sarah+Smith&background=0ea5e9&color=fff" alt="Dr" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', border: '2px solid #0ea5e9' }} />
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <StatCard title="Waiting" value={stats.waiting} color="#0ea5e9" icon={<Users size={20} />} />
          <StatCard title="Critical" value={stats.critical} color="#ef4444" icon={<AlertTriangle size={20} />} />
          <StatCard title="Treated" value={stats.treated} color="#10b981" icon={<CheckCircle size={20} />} />
          <StatCard title="Total" value={stats.total} color="#f59e0b" icon={<Clock size={20} />} />
        </div>

        {/* Main Grid: Patient List + Detail */}
        <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem', flex: 1, minHeight: '600px', overflow: 'hidden' }}>
          
          {/* Patient Queue List */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1rem', margin: 0, color: '#0f172a' }}>Today's Queue</h3>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  style={{ width: '100%', paddingLeft: '2.25rem', padding: '0.65rem 0.75rem 0.65rem 2.25rem', borderRadius: '0.6rem', border: '1px solid #e2e8f0', fontSize: '0.9rem' }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {filteredPatients.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>No patients found</div>
              ) : (
                filteredPatients.map(p => (
                  <div 
                    key={p.id} 
                    onClick={() => setSelectedPatient(p)}
                    style={{ 
                      width: '100%',
                      padding: '1rem', 
                      borderBottom: '1px solid #e2e8f0',
                      cursor: 'pointer', 
                      background: selectedPatient?.id === p.id ? '#f0f9ff' : 'white',
                      borderLeft: selectedPatient?.id === p.id ? '3px solid #0ea5e9' : '3px solid transparent',
                      textAlign: 'left',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedPatient?.id !== p.id) e.currentTarget.style.background = '#f8fafc';
                    }}
                    onMouseLeave={(e) => {
                      if (selectedPatient?.id !== p.id) e.currentTarget.style.background = 'white';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '700', color: '#0f172a' }}>{p.name}</h4>
                      <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '0.4rem', background: p.severity === 'High' ? '#fee2e2' : p.severity === 'Medium' ? '#fef3c7' : '#f0fdf4', color: p.severity === 'High' ? '#dc2626' : p.severity === 'Medium' ? '#d97706' : '#16a34a', fontWeight: '600' }}>
                        {p.severity}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.35rem' }}>{p.age} yrs • {p.gender}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{p.time}</div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Patient Details - Right Side */}
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            {selectedPatient ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'auto', height: '100%', padding: '1.5rem', background: '#fafbfc' }}>
                
                {/* Patient Info Card */}
                <div style={{ background: 'white', borderRadius: '0.75rem', border: '1px solid #e2e8f0', padding: '1.25rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <div style={{ width: '3rem', height: '3rem', background: 'linear-gradient(135deg, #e0f2fe, #bfdbfe)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: '800', color: '#0ea5e9', flexShrink: 0 }}>
                        {selectedPatient.name.charAt(0)}
                      </div>
                      <div>
                        <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: '#0f172a' }}>{selectedPatient.name}</h2>
                        <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.7rem', background: '#e0f2fe', color: '#0284c7', padding: '0.2rem 0.4rem', borderRadius: '0.3rem', fontWeight: '600' }}>{selectedPatient.age} yrs</span>
                          <span style={{ fontSize: '0.7rem', background: '#e0f2fe', color: '#0284c7', padding: '0.2rem 0.4rem', borderRadius: '0.3rem', fontWeight: '600' }}>{selectedPatient.gender}</span>
                          <span style={{ fontSize: '0.7rem', background: selectedPatient.severity === 'High' ? '#fee2e2' : '#fef3c7', color: selectedPatient.severity === 'High' ? '#dc2626' : '#d97706', padding: '0.2rem 0.4rem', borderRadius: '0.3rem', fontWeight: '600' }}>{selectedPatient.severity}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setSelectedPatient(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '0.25rem', flexShrink: 0 }}>
                      <X size={18} />
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #e2e8f0' }}>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '600', margin: '0 0 0.35rem 0' }}>Status</p>
                      <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '700', color: '#0f172a' }}>{selectedPatient.status}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '600', margin: '0 0 0.35rem 0' }}>Appointment</p>
                      <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '700', color: '#0f172a' }}>{selectedPatient.time}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '600', margin: '0 0 0.35rem 0' }}>Phone</p>
                      <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: '600', color: '#0f172a' }}>{selectedPatient.phone}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '600', margin: '0 0 0.35rem 0' }}>Medical History</p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#0f172a' }}>{selectedPatient.medicalHistory.join(', ')}</p>
                    </div>
                  </div>
                </div>

                {/* Chief Complaint Card */}
                <div style={{ background: '#f0f9ff', borderRadius: '0.75rem', border: '1px solid #bae6fd', padding: '1.25rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 0 0.75rem 0', color: '#0284c7', fontWeight: '700', fontSize: '0.9rem' }}>
                    <Stethoscope size={16} /> Chief Complaint
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: '#0f172a', lineHeight: '1.5', fontWeight: '500' }}>
                    "{selectedPatient.issue}"
                  </p>
                </div>

                {/* Vitals Card */}
                <div style={{ background: 'white', borderRadius: '0.75rem', border: '1px solid #e2e8f0', padding: '1.25rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 0 1rem 0', color: '#0f172a', fontWeight: '700', fontSize: '0.9rem' }}>
                    <Activity size={16} color="#0ea5e9" /> Clinical Vitals
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
                    <VitalCard label="BP" value="120/80" unit="mmHg" />
                    <VitalCard label="HR" value="72" unit="bpm" />
                    <VitalCard label="Temp" value="98.6" unit="°F" />
                    <VitalCard label="SpO2" value="98" unit="%" />
                  </div>
                </div>

                {/* Prescription Card */}
                <div style={{ background: 'white', borderRadius: '0.75rem', border: '1px solid #e2e8f0', padding: '1.25rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 0 1rem 0', color: '#0f172a', fontWeight: '700', fontSize: '0.9rem' }}>
                    <Pill size={16} color="#0ea5e9" /> Prescription
                  </h4>
                  
                  {!showPrescriptionForm ? (
                    <button 
                      onClick={() => setShowPrescriptionForm(true)}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', background: '#0ea5e9', color: 'white', border: 'none', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s' }}
                      onMouseEnter={(e) => e.target.style.background = '#0284c7'}
                      onMouseLeave={(e) => e.target.style.background = '#0ea5e9'}
                    >
                      <Plus size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: 'middle' }} /> Add Prescription
                    </button>
                  ) : (
                    <form onSubmit={handlePrescribe} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#0f172a', marginBottom: '0.3rem' }}>Medicine Name</label>
                        <input type="text" placeholder="e.g. Paracetamol" style={{ width: '100%', padding: '0.5rem', borderRadius: '0.4rem', border: '1px solid #e2e8f0', fontSize: '0.85rem' }} required />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#0f172a', marginBottom: '0.3rem' }}>Dosage</label>
                          <input type="text" placeholder="500mg" style={{ width: '100%', padding: '0.5rem', borderRadius: '0.4rem', border: '1px solid #e2e8f0', fontSize: '0.85rem' }} required />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#0f172a', marginBottom: '0.3rem' }}>Frequency</label>
                          <select style={{ width: '100%', padding: '0.5rem', borderRadius: '0.4rem', border: '1px solid #e2e8f0', fontSize: '0.85rem' }} required>
                            <option>1-0-1</option>
                            <option>1-1-1</option>
                            <option>0-1-0</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#0f172a', marginBottom: '0.3rem' }}>Notes</label>
                        <textarea placeholder="Clinical notes..." style={{ width: '100%', padding: '0.5rem', borderRadius: '0.4rem', border: '1px solid #e2e8f0', minHeight: '60px', fontFamily: 'inherit', fontSize: '0.85rem' }} />
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <button type="button" onClick={() => setShowPrescriptionForm(false)} style={{ flex: 1, padding: '0.6rem', borderRadius: '0.4rem', border: '1px solid #e2e8f0', background: 'white', color: '#64748b', fontWeight: '600', cursor: 'pointer', fontSize: '0.8rem' }}>
                          Cancel
                        </button>
                        <button type="submit" style={{ flex: 1, padding: '0.6rem', borderRadius: '0.4rem', background: '#0ea5e9', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer', fontSize: '0.8rem' }}>
                          <CheckCircle size={13} style={{ display: 'inline', marginRight: '0.25rem', verticalAlign: 'middle' }} /> Complete
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            ) : (
              <div style={{ background: 'white', borderRadius: '1rem', border: '2px dashed #e2e8f0', padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%' }}>
                 <Users size={48} color="#cbd5e1" style={{ marginBottom: '1.5rem' }} />
                 <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0f172a', margin: 0, marginBottom: '0.5rem' }}>Select a Patient</h3>
                 <p style={{ color: '#64748b', margin: 0 }}>Click on a patient from the queue to view their details and manage prescription</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ title, value, color, icon }) => (
  <div style={{ background: 'white', borderRadius: '0.75rem', border: '1px solid #e2e8f0', padding: '1.25rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0, fontWeight: '600', textTransform: 'uppercase' }}>{title}</p>
        <p style={{ fontSize: '1.75rem', fontWeight: '900', margin: '0.5rem 0 0 0', color: '#0f172a' }}>{value}</p>
      </div>
      <div style={{ padding: '0.6rem', background: color, borderRadius: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
        {icon}
      </div>
    </div>
  </div>
);

const VitalCard = ({ label, value, unit }) => (
  <div style={{ background: '#f8fafc', borderRadius: '0.5rem', border: '1px solid #e2e8f0', padding: '0.75rem', textAlign: 'center' }}>
     <p style={{ fontSize: '0.65rem', color: '#94a3b8', margin: 0, fontWeight: '700', textTransform: 'uppercase' }}>{label}</p>
     <p style={{ fontSize: '1.25rem', fontWeight: '900', margin: '0.25rem 0', color: '#0f172a' }}>{value}</p>
     <p style={{ fontSize: '0.65rem', color: '#94a3b8', margin: 0, fontWeight: '600' }}>{unit}</p>
  </div>
);

export default DoctorDashboard;

