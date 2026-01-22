"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, RefreshCcw } from 'lucide-react';

export default function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I'm Janhavi's AI assistant. I can tell you about her Master's research in AI, her technical projects, or her experience with neural architectures. What would you like to know?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: data.response 
      }]);
    } catch (error) {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: "I'm having trouble connecting to my brain (the Python backend). Please make sure the FastAPI server is running on port 8000!" 
      }]);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      {/* Header for the section */}
      <div className="flex flex-col items-center mb-12 text-center">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20 text-[#38bdf8] text-sm font-bold mb-4">
          <Sparkles size={16} /> AI POWERED
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Recruiter <span className="text-[#38bdf8]">Console</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl">
          Don't just read a resume. Interview my autonomous agent to find out if I'm the right fit for your team.
        </p>
      </div>

      {/* Main Chat Box */}
      <div className="relative group">
        {/* Decorative background glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#38bdf8] to-blue-500 rounded-[2rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        
        <div className="relative flex flex-col h-[600px] w-full bg-[#16161a] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
          
          {/* Chat Header */}
          <div className="p-6 bg-white/5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#38bdf8] flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.4)]">
                <Bot color="white" size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold leading-none">Janhavi's AI Agent</h3>
                <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest flex items-center gap-1 mt-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Online & Ready
                </span>
              </div>
            </div>
            <button 
              onClick={() => setMessages([messages[0]])}
              className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all"
            >
              <RefreshCcw size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth custom-scrollbar"
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'ai' ? 'justify-start' : 'justify-end'} items-end gap-3`}>
                {m.role === 'ai' && (
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#38bdf8] border border-white/10">
                    <Bot size={16} />
                  </div>
                )}
                <div className={`p-4 rounded-2xl max-w-[75%] text-sm leading-relaxed shadow-sm ${
                  m.role === 'ai' 
                  ? 'bg-white/5 text-gray-200 rounded-bl-none border border-white/10' 
                  : 'bg-[#38bdf8] text-white rounded-br-none font-medium'
                }`}>
                  {m.content}
                </div>
                {m.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-[#38bdf8]/20 flex items-center justify-center text-[#38bdf8] border border-[#38bdf8]/20">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#38bdf8]">
                  <Bot size={16} />
                </div>
                <div className="bg-white/5 p-4 rounded-2xl rounded-bl-none border border-white/10 flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white/5 border-t border-white/5">
            <div className="relative flex items-center">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about her skills, experience, or research..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 focus:outline-none focus:border-[#38bdf8]/50 focus:bg-white/10 transition-all text-white placeholder:text-gray-600"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="absolute right-3 p-2 bg-[#38bdf8] hover:bg-[#c026d3] disabled:opacity-50 disabled:hover:bg-[#38bdf8] text-white rounded-xl transition-all shadow-lg"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-[10px] text-gray-500 text-center mt-4 tracking-widest uppercase font-bold">
              Powered by FastAPI & LangChain
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}