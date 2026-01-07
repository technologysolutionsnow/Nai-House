
import React, { useState, useEffect, useRef } from 'react';
import { Search, Send, MapPin, Sparkles, LayoutGrid, BarChart3, MessageSquare, Info, ExternalLink } from 'lucide-react';
import NeighborhoodCard from './components/NeighborhoodCard';
import TrendChart from './components/TrendChart';
import { GeminiService } from './services/geminiService';
import { Neighborhood, ChatMessage, GroundingSource } from './types';

// Initial Mock Data for UI
const POPULAR_AREAS: Neighborhood[] = [
  {
    name: "Kilimani",
    avgRent: 75000,
    safetyScore: 8,
    commuteToCBD: "15-30 mins",
    vibes: ["Upmarket", "Safe", "Malls"],
    description: "Centrally located, perfect for expats and young professionals. High availability of modern apartments."
  },
  {
    name: "Westlands",
    avgRent: 90000,
    safetyScore: 7,
    commuteToCBD: "20-40 mins",
    vibes: ["Social", "Corporate", "Nightlife"],
    description: "The business and entertainment hub. Great connectivity but can be noisy and expensive."
  },
  {
    name: "Roysambu",
    avgRent: 25000,
    safetyScore: 6,
    commuteToCBD: "40-60 mins",
    vibes: ["Budget", "Students", "Traders"],
    description: "Affordable housing along Thika Road. High energy but prone to heavy traffic during rush hours."
  },
  {
    name: "South B",
    avgRent: 35000,
    safetyScore: 7,
    commuteToCBD: "10-25 mins",
    vibes: ["Family", "Convenient", "Stable"],
    description: "Strategic location near Mombasa Road. Great for small families and CBD commuters."
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'explore' | 'chat' | 'trends'>('explore');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hello! I'm your Nairobi house hunting assistant. Ask me anything about rent prices, neighborhoods, or traffic!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const gemini = useRef(new GeminiService());

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isLoading) return;

    const userMessage = chatInput;
    setChatInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const { text, sources } = await gemini.current.getNeighborhoodInsights(userMessage);
      setMessages(prev => [...prev, { role: 'assistant', content: text, sources }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting right now. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-900">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 p-4 flex md:flex-col justify-between items-center md:items-stretch sticky top-0 z-20">
        <div className="flex flex-col gap-8 w-full">
          <div className="flex items-center gap-2 px-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <MapPin size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-emerald-900">NaiHouse</span>
          </div>

          <div className="hidden md:flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('explore')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'explore' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              <LayoutGrid size={20} /> Explore
            </button>
            <button 
              onClick={() => setActiveTab('chat')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'chat' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              <MessageSquare size={20} /> AI Assistant
            </button>
            <button 
              onClick={() => setActiveTab('trends')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'trends' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              <BarChart3 size={20} /> Market Trends
            </button>
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <div className="md:hidden flex gap-4">
           <button onClick={() => setActiveTab('explore')} className={`p-2 rounded-lg ${activeTab === 'explore' ? 'text-emerald-600' : 'text-slate-400'}`}><LayoutGrid /></button>
           <button onClick={() => setActiveTab('chat')} className={`p-2 rounded-lg ${activeTab === 'chat' ? 'text-emerald-600' : 'text-slate-400'}`}><MessageSquare /></button>
           <button onClick={() => setActiveTab('trends')} className={`p-2 rounded-lg ${activeTab === 'trends' ? 'text-emerald-600' : 'text-slate-400'}`}><BarChart3 /></button>
        </div>

        <div className="hidden md:block mt-auto p-4 bg-emerald-900 rounded-2xl text-white">
          <p className="text-xs font-medium opacity-70 mb-1">PRO TIP</p>
          <p className="text-sm font-semibold leading-snug">Check water reliability before paying any deposit!</p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              {activeTab === 'explore' && 'Explore Neighborhoods'}
              {activeTab === 'chat' && 'Nairobi AI Guide'}
              {activeTab === 'trends' && 'Real Estate Analytics'}
            </h1>
            <p className="text-slate-500 mt-1">Data-driven insights for your next home in the city in the sun.</p>
          </div>
          {activeTab === 'explore' && (
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search estates (e.g. Lavington)..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          )}
        </header>

        <div className="max-w-6xl mx-auto">
          {activeTab === 'explore' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {POPULAR_AREAS.map((area, idx) => (
                <NeighborhoodCard key={idx} neighborhood={area} />
              ))}
              <div className="col-span-full mt-12 p-8 bg-white border border-dashed border-slate-300 rounded-3xl flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <Sparkles size={32} />
                </div>
                <h3 className="text-xl font-bold">Want a tailored search?</h3>
                <p className="text-slate-500 max-w-sm mt-2">Our AI can find specific houses based on your office location, budget, and school needs.</p>
                <button 
                  onClick={() => setActiveTab('chat')}
                  className="mt-6 px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors"
                >
                  Start AI Consultation
                </button>
              </div>
            </div>
          )}

          {activeTab === 'trends' && (
            <div className="space-y-8">
              <TrendChart />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                    <Info size={18} className="text-blue-500" /> Kanjo Rates
                  </h4>
                  <p className="text-sm text-slate-600">Nairobi County rates have seen a 10% adjustment recently. Landlords are passing some of this to tenants.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                    <Info size={18} className="text-emerald-500" /> New Developments
                  </h4>
                  <p className="text-sm text-slate-600">Surge in 1-bedroom apartments in Kilimani/Kileleshwa is stabilizing prices for studios.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                    <Info size={18} className="text-orange-500" /> Demand Hotspots
                  </h4>
                  <p className="text-sm text-slate-600">Waiyaki Way expansion has significantly increased demand for houses in Kikuyu and Uthiru.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="flex flex-col h-[70vh] bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl p-4 ${
                      msg.role === 'user' 
                        ? 'bg-emerald-600 text-white rounded-tr-none' 
                        : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
                    }`}>
                      <p className="text-sm md:text-base whitespace-pre-wrap leading-relaxed">
                        {msg.content}
                      </p>
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-slate-200/50">
                          <p className="text-[10px] uppercase tracking-wider font-bold mb-2 opacity-60">Verified Sources:</p>
                          <div className="flex flex-wrap gap-2">
                            {msg.sources.map((s, idx) => (
                              <a 
                                key={idx} 
                                href={s.uri} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-1 bg-white/50 hover:bg-white text-[11px] font-medium rounded-md border border-slate-300 transition-colors"
                              >
                                {s.title || "Reference"} <ExternalLink size={10} />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 rounded-2xl p-4 flex gap-1.5 items-center">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="p-4 bg-slate-50 border-t border-slate-200 flex gap-2">
                <input 
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about rent in Syokimau or safety in Ngong..."
                  className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-12 h-12 flex items-center justify-center bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
