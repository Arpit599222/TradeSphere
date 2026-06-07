import React, { useState, useRef, useEffect } from 'react';
import { Globe, Send, ShieldCheck, User, ShieldAlert, Cpu } from 'lucide-react';

interface Message {
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Intelligence terminal initialized. I can assist you with export control checks, entity screenings, HTS code verification, or regulatory audits. Please enter a transaction or entity name to audit.",
      timestamp: '09:30'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMsg: Message = {
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setTyping(true);

    // AI response simulation
    setTimeout(() => {
      let replyText = "Log query received. Cross-referencing OFAC Denied Parties List and HTS descriptions...";
      
      const lowerText = inputText.toLowerCase();
      if (lowerText.includes('hts') || lowerText.includes('harmonized')) {
        replyText = "HTS code 8411.91 (parts for gas turbines) identified. Dual-use export authorization is required if rated output capacity exceeds 25MW. Would you like me to generate a license audit checklist?";
      } else if (lowerText.includes('sanction') || lowerText.includes('ofac') || lowerText.includes('restricted')) {
        replyText = "OFAC SDN list updated today at 08:00 UTC. Running verification on pending shipment queues... No matching entities detected. Transit queue is verified clean.";
      } else if (lowerText.includes('invoice') || lowerText.includes('upload')) {
        replyText = "You can queue invoice documents in the Upload Center. Once uploaded, the extractor parses tax IDs, currency codes, and flags any regulatory anomalies.";
      }

      setMessages(prev => [...prev, {
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setTyping(false);
    }, 1200);
  };

  const presetQueries = [
    "Verify HTS code 8411.91 for turbine parts",
    "Did OFAC update sanctions lists today?",
    "Check compliance regulations for shipping to Germany"
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] gap-lg animate-fadeIn text-white">
      {/* Title */}
      <div className="pb-md border-b border-outline">
        <h2 className="font-headline-lg text-headline-lg text-white font-bold flex items-center gap-xs">
          <Globe className="text-primary" /> Analyst Workspace
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
          Consult the regulatory compliance engine for instant verification of customs entries and sanctions list screenings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg flex-1 min-h-0">
        {/* Left Side: Capabilities & Presets */}
        <div className="lg:col-span-1 hidden lg:flex flex-col gap-md">
          <div className="glass-card rounded p-md flex flex-col border border-outline bg-surface">
            <h3 className="font-label-md text-label-md text-white font-bold flex items-center gap-xs mb-sm">
              <ShieldCheck size={16} className="text-primary" /> Core Capabilities
            </h3>
            <ul className="space-y-sm font-body-sm text-body-sm text-on-surface-variant">
              <li className="flex gap-xs items-start">
                <ShieldAlert size={14} className="text-primary mt-0.5 flex-shrink-0" />
                Dual-Use Export Restrictions
              </li>
              <li className="flex gap-xs items-start">
                <Cpu size={14} className="text-primary mt-0.5 flex-shrink-0" />
                HTS Code Mapping Audits
              </li>
              <li className="flex gap-xs items-start">
                <Globe size={14} className="text-primary mt-0.5 flex-shrink-0" />
                OFAC / SDN Auto-Screening
              </li>
            </ul>
          </div>

          <div className="glass-card rounded p-md flex-1 border border-outline bg-surface">
            <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-sm">Quick Consultations</h4>
            <div className="space-y-xs">
              {presetQueries.map((query, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputText(query)}
                  className="w-full text-left p-sm rounded bg-surface border border-outline hover:border-primary text-body-sm text-white hover:text-primary transition-all cursor-pointer font-medium"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className="lg:col-span-3 glass-card rounded border border-outline flex flex-col min-h-0 bg-surface">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-lg space-y-md">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-md max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                  msg.sender === 'ai' ? 'border-primary bg-surface text-primary font-semibold' : 'border-outline bg-surface-container text-white'
                }`}>
                  {msg.sender === 'ai' ? <Globe size={16} /> : <User size={16} />}
                </div>
                <div className={`p-md rounded ${
                  msg.sender === 'ai' 
                    ? 'bg-surface-container border border-outline text-white' 
                    : 'bg-primary text-white font-medium shadow-md'
                }`}>
                  <p className="font-body-md text-body-md leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <span className={`font-label-sm text-[10px] block mt-sm text-right ${
                    msg.sender === 'ai' ? 'text-on-surface-variant' : 'text-white/70'
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-md max-w-[85%]">
                <div className="w-8 h-8 rounded-full border border-primary bg-surface text-primary font-semibold flex items-center justify-center animate-pulse">
                  <Globe size={16} />
                </div>
                <div className="p-md rounded bg-surface-container border border-outline text-white flex items-center gap-xs">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-75"></span>
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}
            <div ref={scrollRef}></div>
          </div>

          {/* Chat Input */}
          <div className="p-md border-t border-outline flex gap-sm items-center bg-surface-container/30">
            <input
              type="text"
              placeholder="Ask Sentinel AI about trade codes, entity risk, or regulations..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-surface border border-outline rounded px-md py-sm text-body-sm text-white focus:border-primary focus:ring-0 placeholder:text-on-surface-variant/40 outline-none"
            />
            <button
              onClick={handleSend}
              className="p-sm rounded bg-primary text-white hover:bg-primary/90 transition-colors cursor-pointer"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
