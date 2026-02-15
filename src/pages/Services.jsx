import React from 'react';
import { 
  Activity, Calendar, Video, Truck, Pill, Shield, 
  UserPlus, FileText, CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div style={{ paddingTop: '8rem', paddingBottom: '5rem', minHeight: '100vh' }}>
      <div className="container">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#0f172a' }}>Our Healthcare Services</h1>
          <p style={{ color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontSize: '1.25rem', lineHeight: '1.6' }}>
             We bridge the gap between patients and providers with cutting-edge technology. 
             Explore our comprehensive suite of health modules designed for your well-being.
          </p>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-8" style={{ paddingBottom: '4rem' }}>
          
          <ServiceSection 
             icon={<Activity size={40} />} 
             title="AI Symptom Analysis" 
             desc="Our advanced AI engine analyzes your symptoms in real-time to provide immediate triage and doctor recommendations. It acts as your first line of defense, ready 24/7."
             features={['Instant Triage', 'Severity Detection', 'Doctor Matching']}
             link="/ai-analysis"
             btnText="Try AI Analysis"
             color="#0ea5e9"
             bgColor="#e0f2fe"
             btnClass="btn-primary"
             reversed={false}
          />

          <ServiceSection 
             icon={<Truck size={40} />} 
             title="Emergency Response" 
             desc="One-tap ambulance calling integrated with live GPS tracking. We automatically alert the nearest hospital and share your critical health data while help is on the way."
             features={['One-Tap SOS', 'Live GPS Tracking', 'Hospital Pre-Alert']}
             link="/emergency"
             btnText="View Emergency Module"
             color="#ef4444"
             bgColor="#fee2e2"
             btnClass="btn-danger"
             reversed={true}
          />

          <ServiceSection 
             icon={<Calendar size={40} />} 
             title="Doctor Appointments" 
             desc="Browse a curated list of top specialists. View experience, fees, and ratings transparency. Book slots instantly without phone calls or waiting."
             features={['Instant Booking', 'Real-time Availability', 'Specialist Filters']}
             link="/doctors"
             btnText="Find a Doctor"
             color="#10b981"
             bgColor="#d1fae5"
             btnClass="btn-secondary"
             reversed={false}
          />

        </div>
        
        {/* CTA */}
        <div className="card" style={{ background: 'linear-gradient(to right, #f8fafc, #f1f5f9)', padding: '4rem', textAlign: 'center', color: '#0f172a', position: 'relative', overflow: 'hidden' }}>
            
            <div style={{ position: 'relative', zIndex: 10 }}>
              <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#0f172a' }}>Ready to experience modern healthcare?</h2>
              <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>Get Started Now</Link>
            </div>
        </div>

      </div>
    </div>
  );
};

const ServiceSection = ({ icon, title, desc, features, link, btnText, color, bgColor, btnClass, reversed }) => (
  <div className="card" style={{ 
      padding: 0, 
      overflow: 'hidden', 
      display: 'flex', 
      flexDirection: reversed ? 'row-reverse' : 'row',
      alignItems: 'stretch',
      background: '#f8fafc'
  }}>
      <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ width: '5rem', height: '5rem', borderRadius: '1rem', background: bgColor, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              {icon}
          </div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem', color: '#0f172a' }}>{title}</h2>
          <p style={{ color: '#64748b', fontSize: '1.125rem', marginBottom: '2rem', lineHeight: '1.625' }}>
              {desc}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              {features.map(f => (
                  <span key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '0.5rem 1rem', borderRadius: '9999px', fontWeight: '500', fontSize: '0.875rem', color: '#475569' }}>
                      <CheckCircle size={16} color={color} /> {f}
                  </span>
              ))}
          </div>
          <div>
            <Link to={link} className={`btn ${btnClass}`}>
                {btnText}
            </Link>
          </div>
      </div>
      <div style={{ flex: 1, minHeight: '400px', background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          {/* Decorative Elements */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.3, background: 'radial-gradient(circle at center, rgba(255,255,255,0.2), transparent)' }}></div>
          
          <div style={{ opacity: 0.8, color: color, transform: 'scale(1)', transition: 'transform 0.5s' }}>
              {React.cloneElement(icon, { size: 180, strokeWidth: 1 })}
          </div>
      </div>
     <style>{`
        @media (max-width: 1024px) {
            .card { flex-direction: column !important; }
            .card > div:last-child { min-height: 250px !important; }
        }
     `}</style>
  </div>
);

export default Services;
