import React, { useState } from 'react';
import axios from 'axios';

export default function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi! I am your GreenTech AI Assistant. Ask me anything about our plant stock or automation gadgets! 🌿' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8080/api/ai/chat', { message: userText });
      setMessages(prev => [...prev, { sender: 'ai', text: response.data.reply }]);
    } catch (error) {
      console.error("AI node connection error:", error);
      setMessages(prev => [...prev, { sender: 'ai', text: "Sorry, I'm having trouble connecting to my central brain matrix right now. Please try again! 🛠️" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-emerald-700 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer animate-bounce"
        >
          <span className="text-2xl">💬</span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        </button>
      )}

      {isOpen && (
        <div className="bg-white w-80 sm:w-96 h-[450px] rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-slideUp">
          <div className="bg-gradient-to-r from-emerald-800 to-teal-800 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <div>
                <h4 className="font-black text-sm tracking-wide">GreenTech Bot AI</h4>
                <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest">Active Assistant</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white font-bold text-sm cursor-pointer">✕</button>
          </div>

          <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3 bg-gray-50/50">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium leading-relaxed shadow-xs ${
                  msg.sender === 'user' 
                    ? 'bg-emerald-600 text-white ml-auto rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-100 mr-auto rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="bg-white text-gray-400 border border-gray-100 mr-auto rounded-2xl rounded-bl-none p-3 text-xs font-bold animate-pulse">
                Thinking... 💭
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2 items-center">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask me about seeds, soil, automated tags..."
              className="flex-grow bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-100"
            />
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer shrink-0"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}