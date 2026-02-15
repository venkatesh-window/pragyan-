import React from 'react';
import { FileText, Download, Share2, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const MedicalRecords = () => {
  const records = [
    { id: 1, title: 'Blood Test Report', date: '2025-10-15', doctor: 'Dr. Sarah Smith', type: 'Lab Report' },
    { id: 2, title: 'General Checkup Summary', date: '2025-09-01', doctor: 'Dr. Emily Johnson', type: 'Prescription' },
    { id: 3, title: 'X-Ray (Chest)', date: '2025-08-20', doctor: 'Dr. Michael Chen', type: 'Radiology' }
  ];

  return (
    <div style={{ paddingTop: '8rem', minHeight: '100vh', background: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        
        <div style={{ marginBottom: '1rem' }}>
             <Link to="/patient/dashboard" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center' }}>← Back to Dashboard</Link>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a' }}>Medical Records</h1>
            <p style={{ color: '#64748b' }}>Access and manage your health history.</p>
          </div>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Share2 size={18} /> Share with Doctor
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {records.map(rec => (
            <div key={rec.id} className="card animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'white', border: '1px solid #e2e8f0', padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ padding: '1rem', background: '#bae6fd', borderRadius: '1rem', color: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <FileText size={24} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', fontWeight: 'bold', color: '#0f172a' }}>{rec.title}</h3>
                        <p style={{ color: '#64748b', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <Calendar size={14} />
                            {rec.date} • {rec.doctor}
                        </p>
                    </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', borderRadius: '50px', cursor: 'default', color: '#64748b', borderColor: '#e2e8f0' }}>
                        {rec.type}
                    </span>
                    <button className="btn" style={{ padding: '0.5rem', color: '#64748b', background: 'transparent', border: 'none' }} title="Download">
                        <Download size={20} />
                    </button>
                </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default MedicalRecords;
