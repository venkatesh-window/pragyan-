import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertCircle, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SymptomAnalysis = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI Health Assistant. Describe your symptoms.", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState('English');
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleMicClick = () => {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
          alert("Your browser does not support voice input. Please use Chrome or Edge.");
          return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      // Set language map
      const langMap = { 'English': 'en-US', 'Tamil': 'ta-IN', 'Hindi': 'hi-IN' };
      recognition.lang = langMap[language] || 'en-US';

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsListening(false);
      };

      recognition.onerror = (event) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
      };

      recognition.onend = () => {
          setIsListening(false);
      };
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI Analysis
    setTimeout(() => {
      let responseText = "";
      let severity = "low";
      let doctorType = "General Physician";

      // Simple keyword detection (works for English demo, would use API for multi-lang in prod)
      const text = userMsg.text.toLowerCase();
      
      if (text.includes('chest') || text.includes('heart') || text.includes('breath') || text.includes('pain')) {
         responseText = "⚠️ **POTENTIAL EMERGENCY**\nBased on symptoms, this looks critical. I have found **Priority Slots** for you.";
         severity = "critical";
         doctorType = "Cardiologist";
      } else if (text.includes('fever') || text.includes('headache') || text.includes('कாய்ச்சல்') || text.includes('बुखार')) {
         responseText = "It seems like a viral fever. I recommend a General Physician. Stay hydrated.";
         severity = "moderate";
         doctorType = "General Physician";
      } else {
         responseText = "I recommend a general checkup.";
      }

      const botMsg = { id: Date.now() + 1, text: responseText, sender: 'bot', severity, doctorType };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div style={{ paddingTop: '80px', height: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', maxWidth: '900px', paddingBottom: '2rem' }}>
        
        {/* Header with Language */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: '1.5rem', padding: '1rem', background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
          <h1 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 'bold', color: '#0f172a' }}>
            <div style={{ padding: '0.5rem', background: '#e0f2fe', borderRadius: '0.5rem' }}>
                <Bot size={28} color="#0ea5e9" /> 
            </div>
            Health Assistant
          </h1>
          <select 
            className="input" 
            style={{ width: 'auto', padding: '0.5rem 1rem', background: 'white' }} 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
              <option>English</option>
              <option>Tamil</option>
              <option>Hindi</option>
          </select>
        </div>

        {/* Chat Area */}
        <div className="card" style={{ flex: 1, overflowY: 'auto', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'white', backdropFilter: 'blur(10px)', border: '1px solid #e2e8f0' }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{ 
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
              display: 'flex',
              gap: '1rem',
              flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
            }}>
              {msg.sender === 'bot' && (
                <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Bot size={20} color="#0ea5e9" />
                </div>
              )}
              {msg.sender === 'user' && (
                <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#e9d5ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <User size={20} color="#a855f7" />
                </div>
              )}
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ 
                    padding: '1rem 1.5rem', 
                    borderRadius: '1.5rem', 
                    borderTopLeftRadius: msg.sender === 'bot' ? '0' : '1.5rem',
                    borderTopRightRadius: msg.sender === 'user' ? '0' : '1.5rem',
                    background: msg.sender === 'user' ? 'linear-gradient(135deg, #0ea5e9, #38bdf8)' : '#f1f5f9',
                    color: msg.sender === 'user' ? 'white' : '#0f172a',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    whiteSpace: 'pre-wrap',
                    lineHeight: '1.6',
                    border: msg.sender === 'bot' ? '1px solid #e2e8f0' : 'none'
                  }}>
                    {msg.text}
                  </div>

                  {/* Actions */}
                  {msg.sender === 'bot' && msg.doctorType && (
                     <div className="animate-fade-in" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                        {msg.severity === 'critical' && (
                            <button onClick={() => navigate('/emergency')} className="btn" style={{ background: '#ef4444', color: 'white', padding: '0.5rem 1rem', fontSize: '0.875rem', border: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                               <AlertCircle size={16} /> Emergency SOS
                            </button>
                        )}
                        <button 
                            onClick={() => {
                                // AUTO-BOOK QUEUE SLOT LOGIC
                                const user = JSON.parse(localStorage.getItem('user') || '{}');
                                const newQueueItem = {
                                    id: Date.now(),
                                    name: user.name || 'Guest User',
                                    age: 30, // Mock, usually from profile
                                    time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
                                    issue: msg.text, // Use the user's reported symptom
                                    severity: msg.severity === 'critical' ? 'High' : msg.severity === 'moderate' ? 'Medium' : 'Low',
                                    status: 'Waiting',
                                    aiDecision: true // Explicitly mark this as an AI Decision
                                };
                                
                                // Get existing queue
                                const currentQueue = JSON.parse(localStorage.getItem('doctor_queue') || '[]');
                                const updatedQueue = [...currentQueue, newQueueItem];
                                localStorage.setItem('doctor_queue', JSON.stringify(updatedQueue));
                                
                                alert(`Simulated Booking Successful!\nSeverity: ${newQueueItem.severity}\nYou have been added to the Doctor's Priority Queue.`);
                                navigate('/patient/dashboard');
                            }}
                            className="btn btn-primary" 
                            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                        >
                           <CheckCircle size={16} /> Book {msg.severity === 'critical' ? 'Priority' : ''} Slot
                        </button>
                     </div>
                  )}
              </div>
            </div>
          ))}
          
          {isTyping && (
             <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', paddingLeft: '1rem' }}>
                 <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={20} color="#0ea5e9" className="animate-pulse" />
                 </div>
                 <p style={{ color: '#64748b', fontSize: '0.9rem', fontStyle: 'italic' }}>AI is analyzing symptoms...</p>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ background: 'white', padding: '1rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', gap: '1rem', alignItems: 'center', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
          <button 
            onClick={handleMicClick}
            className={`btn ${isListening ? 'animate-pulse' : ''}`}
            style={{ 
                padding: '0.75rem', borderRadius: '50%', width: '3.5rem', height: '3.5rem', 
                background: isListening ? '#ef4444' : '#f1f5f9',
                color: isListening ? 'white' : '#64748b',
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none'
            }}
            title="Voice Input"
          >
            {isListening ? <div className="dot" style={{width: 12, height: 12, background: 'white', borderRadius: '50%'}}></div> : <div style={{fontSize: 24}}>🎤</div>}
          </button>
          
          <input 
            type="text" 
            className="input" 
            placeholder={isListening ? "Listening..." : "Type symptoms or use voice..."}
            style={{ border: 'none', background: 'transparent', height: '3.5rem', padding: '0', fontSize: '1.125rem', color: '#0f172a' }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={isListening}
          />
          <button 
            onClick={handleSend}
            className="btn btn-primary" 
            style={{ padding: '0', borderRadius: '50%', width: '3.5rem', height: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
       <style>{`
          .animate-pulse { animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
          @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
        `}</style>
    </div>
  );
};

export default SymptomAnalysis;
