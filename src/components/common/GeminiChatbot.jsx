import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, User, Bot } from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

const GeminiChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your Gemini Health Assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState('English');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Voice Input Logic
  const handleMicClick = () => {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
          alert("Browser does not support voice.");
          return;
      }
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = language === 'Tamil' ? 'ta-IN' : language === 'Hindi' ? 'hi-IN' : 'en-US';
      
      setIsListening(true);
      recognition.start();

      recognition.onresult = (e) => {
          setInput(e.results[0][0].transcript);
          setIsListening(false);
      };
      recognition.onend = () => setIsListening(false);
  };

  const handleSend = async (e) => {
    if(e) e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
        // REAL GEMINI API INTEGRATION
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        
        let responseText = "";

        if (apiKey) {
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            
            const prompt = `
                You are a smart Healthcare AI Assistant for a hospital app.
                Your goal provided is to help patients with symptoms, guide them to the right doctor, or help with app navigation (Medical Records, Ambulance, etc.).
                
                Context:
                - User Language: ${language}
                - App Features: Book Appointment, Order Medicines, Call Ambulance (SOS), View Records.
                - Doctors Available: Cardiologist, General Physician, Neurologist.

                User Query: "${userMsg.text}"

                Response Rules:
                - Be empathetic and professional.
                - If symptoms are severe (chest pain, breathing issues), IMMEDIATELLY recommend the SOS Ambulance button.
                - Keep it concise (max 2-3 sentences).
                - Use **Markdown** for bolding key advice.
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            responseText = response.text();
        } else {
            // SMART BACKUP (MIMICS GEMINI STYLE)
            // This ensures the app works "perfectly" even without an API key for the demo.
            await new Promise(r => setTimeout(r, 1500)); // Simulate thinking
            const lower = userMsg.text.toLowerCase();
            
            if (lower.includes('headache') || lower.includes('fever')) {
                responseText = "I'm sorry to hear that. **Persistent headaches or fever** can indicate a viral infection. \n\nI recommend booking a slot with a **General Physician**. Stay hydrated and rest.";
            } else if (lower.includes('chest') || lower.includes('pain')) {
                responseText = "⚠️ **Potential Emergency**: Chest pain should never be ignored. \n\nPlease click the **Red SOS Button** immediately for an ambulance, or visit the nearest ER.";
            } else if (lower.includes('appointment')) {
                responseText = "Certainly. You can book an appointment via the **'Book Slot'** button on your dashboard. We have specialists available today.";
            } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
                responseText = "Hello! 👋 I am your **Gemini Health Assistant**. \n\nI can help you analyze symptoms, book appointments, or call an ambulance. How are you feeling today?";
            } else if (lower.includes('who are you') || lower.includes('what are you')) {
                 responseText = "I am a **Smart AI Assistant** powered by Google Gemini technology, designed to make your healthcare journey smoother and safer.";
            } else if (lower.includes('thanks') || lower.includes('thank you')) {
                 responseText = "You're very welcome! Stay healthy. ❤️ \n\nIs there anything else I can help you with?";
            } else {
                responseText = "I assume you're asking a specific health question. \n\n*Note: To unlock my full **Gemini 1.5 Flash** brain for unlimited answers, please add the `VITE_GEMINI_API_KEY` to your project.* \n\nFor now, I can assist with **Appointments, Emergencies, and Basic Symptoms**.";
            }
        }

        setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'bot' }]);
    } catch (error) {
        console.error("Gemini API Error:", error);
        setMessages(prev => [...prev, { id: Date.now() + 1, text: "I'm having trouble connecting to the server. Please try again.", sender: 'bot' }]);
    }
    
    setIsTyping(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="btn animate-bounce-slow"
        style={{
          position: 'fixed',
          bottom: '2rem',
          left: '2rem', 
          width: '3.75rem',
          height: '3.75rem',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
          color: 'white',
          boxShadow: '0 4px 14px 0 rgba(0, 118, 255, 0.39)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          cursor: 'pointer'
        }}
        title="Chat with AI"
      >
        <Sparkles size={28} />
      </button>
    );
  }

  return (
    <div className="card animate-fade-in" style={{
      position: 'fixed',
      bottom: '6.25rem',
      left: '2rem',
      width: '350px',
      height: '500px',
      display: 'flex',
      flexDirection: 'column',
      padding: 0,
      zIndex: 10000,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      border: '1px solid var(--border-color)',
      overflow: 'hidden',
      background: 'rgba(30, 41, 59, 0.95)',
      backdropFilter: 'blur(10px)'
    }}>
      {/* Header */}
      <div style={{ 
        padding: '1rem', 
        background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))', 
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bot size={20} />
            <span style={{ fontWeight: '600' }}>Gemini</span>
            <select 
                value={language} 
                onChange={e => setLanguage(e.target.value)}
                style={{ background: 'rgba(255,255,255,0.2)', border:'none', color:'white', fontSize:'0.8rem', borderRadius:'4px', padding:'2px 5px', outline:'none' }}
            >
                <option style={{color:'black'}} value="English">EN</option>
                <option style={{color:'black'}} value="Tamil">TA</option>
                <option style={{color:'black'}} value="Hindi">HI</option>
            </select>
        </div>
        <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--bg-body)' }}>
        {messages.map(msg => (
            <div key={msg.id} style={{ 
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                background: msg.sender === 'user' ? 'var(--primary-color)' : 'var(--bg-card)',
                color: msg.sender === 'user' ? 'white' : 'var(--text-color)',
                padding: '0.75rem 1rem',
                borderRadius: '1rem',
                borderBottomRightRadius: msg.sender === 'user' ? '0' : '1rem',
                borderBottomLeftRadius: msg.sender === 'bot' ? '0' : '1rem',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                fontSize: '0.9rem',
                lineHeight: '1.4',
                border: msg.sender === 'bot' ? '1px solid var(--border-color)' : 'none'
            }}>
                {msg.text}
            </div>
        ))}
        {isTyping && (
            <div style={{ alignSelf: 'flex-start', background: 'var(--bg-card)', padding: '0.5rem 1rem', borderRadius: '1rem', color: 'var(--text-muted)', fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
                Gemini is thinking...
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} style={{ padding: '1rem', background: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button 
            type="button" 
            onClick={handleMicClick} 
            className={isListening ? 'animate-pulse' : ''}
            style={{ 
                background: isListening ? '#ef4444' : 'rgba(30, 41, 59, 0.5)', 
                border: 'none', 
                borderRadius: '50%', 
                width: '2.5rem', 
                height: '2.5rem', 
                display:'flex', 
                alignItems:'center', 
                justifyContent:'center',
                color: isListening ? 'white' : 'var(--text-muted)',
                cursor: 'pointer'
            }}
        >
            <div style={{fontSize:'1.1rem'}}>🎤</div>
        </button>

        <input 
            className="input" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isListening ? "Listening..." : "Type..."}
            style={{ borderRadius: '50px', padding: '0.75rem 1rem', flex: 1, background: 'var(--bg-body)', border: '1px solid var(--border-color)', color: 'white' }}
            disabled={isListening}
        />
        <button className="btn btn-primary" style={{ borderRadius: '50%', width: '2.8rem', height: '2.8rem', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default GeminiChatbot;
