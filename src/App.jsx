import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import Register from './pages/auth/Register';
import Login from './pages/auth/Login';
import Dashboard from './pages/patient/Dashboard';
import Doctors from './pages/patient/Doctors';
import AppointmentBooking from './pages/patient/AppointmentBooking';
import SymptomAnalysis from './pages/patient/SymptomAnalysis';
import Emergency from './pages/patient/Emergency';
import Services from './pages/Services';
import Appointments from './pages/patient/Appointments';
import DoctorLogin from './pages/doctor/DoctorLogin';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import Pharmacy from './pages/patient/Pharmacy';
import Payment from './pages/patient/Payment';
import MedicalRecords from './pages/patient/MedicalRecords';

import GeminiChatbot from './components/common/GeminiChatbot';

// Wrapper to conditionally render Navbar
const Layout = ({ children }) => {
  const location = useLocation();
  const isDoctorPortal = location.pathname.startsWith('/doctor');

  return (
    <>
      {!isDoctorPortal && <Navbar />}
      {children}
      <GeminiChatbot />
    </>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/patient/dashboard" element={<Dashboard />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/book-appointment/:doctorId" element={<AppointmentBooking />} />
          <Route path="/ai-analysis" element={<SymptomAnalysis />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/services" element={<Services />} />
          <Route path="/appointments" element={<Appointments />} />
          
          {/* Doctor Portal Routes */}
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

          {/* Commerce Routes */}
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/records" element={<MedicalRecords />} />
          
          {/* Redirect /demo to dashboard for now, or landing */}
          <Route path="/demo" element={<LandingPage />} /> 
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
