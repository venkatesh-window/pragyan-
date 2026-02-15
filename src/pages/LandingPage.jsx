import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, UserCheck, Stethoscope, Brain, Clock } from 'lucide-react';

const Landing = () => {
    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a', overflowX: 'hidden' }}>
            
            {/* Hero Section */}
            <header className="container" style={{ paddingTop: '8rem', paddingBottom: '5rem', textAlign: 'center', position: 'relative' }}>
                {/* Background Glow */}
                <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 70%)', pointerEvents: 'none', zIndex: -1 }}></div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: '#e0f2fe', borderRadius: '9999px', border: '1px solid #bae6fd', color: '#0ea5e9', marginBottom: '1.5rem', fontSize: '0.875rem', fontWeight: '600' }}>
                    <Brain size={16} />
                    <span>AI-Powered Healthcare Revolution</span>
                </div>
                
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '800', lineHeight: '1.1', marginBottom: '1.5rem', letterSpacing: '-0.02em', color: '#0f172a' }}>
                    Healiocare <span className="text-gradient"></span>
                </h1>
                
                <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: '1.6' }}>
                    Experience the future of medical assistance. Instant AI diagnosis, 
                    top-tier specialists, and secure health records — all in one beautiful platform.
                </p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        Start Your Journey
                    </Link>
                    <Link to="/login" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        Patient Portal
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-8" style={{ marginTop: '5rem' }}>
                    {[
                        { value: "10k+", label: "Patients Served", icon: UserCheck },
                        { value: "500+", label: "Specialist Doctors", icon: Stethoscope },
                        { value: "24/7", label: "AI Assistance", icon: Clock },
                        { value: "100%", label: "Secure Data", icon: ShieldCheck },
                    ].map((stat, index) => (
                        <div key={index} className="card" style={{ padding: '2rem', textAlign: 'center', background: 'white', border: '1px solid #e2e8f0' }}>
                            <div style={{ width: '3rem', height: '3rem', background: '#e0f2fe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#0ea5e9' }}>
                                <stat.icon size={24} />
                            </div>
                            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.25rem' }}>{stat.value}</h3>
                            <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </header>

            {/* Features Section */}
            <section className="container" style={{ padding: '5rem 1.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#0f172a' }}>Why Choose Pragyan?</h2>
                    <p style={{ color: '#64748b', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>We combine cutting-edge AI with trusted medical expertise.</p>
                </div>

                <div className="grid grid-cols-3 gap-8">
                    {[
                        { 
                            title: "AI-First Diagnosis", 
                            desc: "Our Gemini-powered AI analyzes your symptoms instantly and guides you to the right specialist.",
                            icon: Brain
                        },
                        { 
                            title: "Instant Access", 
                            desc: "Book appointments with top-rated doctors in your area instantly. No waiting on hold.",
                            icon: Clock
                        },
                        { 
                            title: "Secure Records", 
                            desc: "Your health data is encrypted and protected with industry-leading security standards.",
                            icon: ShieldCheck
                        }
                    ].map((feature, i) => (
                        <div key={i} className="card feature-card">
                            <div style={{ width: '3.5rem', height: '3.5rem', background: 'linear-gradient(135deg, #0ea5e9, #38bdf8)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'white', boxShadow: '0 4px 6px -1px rgba(14, 165, 233, 0.3)' }}>
                                <feature.icon size={28} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#0f172a' }}>{feature.title}</h3>
                            <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

             {/* CTA Section */}
             <section style={{ padding: '6rem 1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, var(--primary-dark), var(--secondary-dark))', opacity: 0.1, zIndex: -1 }}></div>
                <div className="container" style={{ background: 'linear-gradient(135deg, #ffffff, #f8fafc)', padding: '4rem 2rem', borderRadius: '2rem', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at top right, rgba(14, 165, 233, 0.1), transparent)', pointerEvents: 'none' }}></div>
                    
                    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 'bold', marginBottom: '1.5rem', color: '#0f172a' }}>Ready to Transform Your Health?</h2>
                    <p style={{ fontSize: '1.125rem', color: '#64748b', marginBottom: '2.5rem', maxWidth: '600px', marginInline: 'auto' }}>
                        Join thousands of users who trust Pragyan Health. Start your journey today.
                    </p>
                    <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
                        Get Started for Free
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ background: 'white', padding: '4rem 0', borderTop: '1px solid #e2e8f0' }}>
                <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                         <div style={{ padding: '0.4rem', borderRadius: '0.5rem', background: '#0284c7', color: 'white' }}>
                             <Activity size={20} />
                         </div>
                        <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#0f172a' }}>Healio Care</span>
                    </div>
                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                        <Link to="/about" style={{ color: '#64748b' }} className="hover:text-white">About Us</Link>
                        <Link to="/contact" style={{ color: '#64748b' }} className="hover:text-white">Contact</Link>
                        <a href="#" style={{ color: '#64748b' }} className="hover:text-white">Privacy</a>
                        <a href="#" style={{ color: '#64748b' }} className="hover:text-white">Terms</a>
                    </div>
                    <div style={{ color: '#64748b', fontSize: '0.875rem' }}>
                        © {new Date().getFullYear()} Pragyan Health.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
