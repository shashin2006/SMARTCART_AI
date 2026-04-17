import React, { useState, useEffect } from 'react';

export default function ChatbotUI({ triggerChatbot }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I am your AI shopping assistant. How can I help you today?' }
  ]);
  const [inputVal, setInputVal] = useState('');

  // Open chatbot automatically if triggered by AI
  useEffect(() => {
    if (triggerChatbot) {
      setIsOpen(true);
    }
  }, [triggerChatbot]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text: inputVal }]);
    const currentInput = inputVal;
    setInputVal('');

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: `I can help you find products related to "${currentInput}". Should I search for you?` 
      }]);
    }, 1000);
  };

  return (
    <div className="chatbot-container">
      <button 
        className={`chat-trigger ${triggerChatbot && !isOpen ? 'pulse' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
      >
        💬
      </button>

      <div className={`chat-window ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <span>AI Assistant</span>
          <button style={{ background:'none', border:'none', color:'white', cursor:'pointer' }} onClick={() => setIsOpen(false)}>✖</button>
        </div>
        
        <div className="chat-body" id="chat-body">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-message ${msg.role}`}>
              {msg.text}
            </div>
          ))}
        </div>
        
        <form className="chat-input" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder="Type your message..." 
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}
