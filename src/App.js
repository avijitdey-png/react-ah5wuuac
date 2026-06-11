
import React, { useState, useEffect, useRef } from 'react';
import { 
  Pickaxe, Shield, Crown, MessageSquare, Server, Map, 
  ChevronRight, Trophy, Users, Star, BugOff, MessageSquarePlus, 
  X, AlertCircle, ShieldAlert, Swords, Terminal, CreditCard,
  Phone, CheckCircle2, Loader2
} from 'lucide-react';

// --- Custom Hooks ---
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
};

// --- Sub-components ---
const Particles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const particleCount = 20;
    const newParticles = Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 10 + 10}s`,
      animationDelay: `${Math.random() * 5}s`,
      size: `${Math.random() * 8 + 4}px`,
      opacity: Math.random() * 0.3 + 0.1,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute bg-amber-500/20 backdrop-blur-sm rounded-sm animate-float"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            boxShadow: '0 0 15px rgba(245, 158, 11, 0.4)'
          }}
        />
      ))}
    </div>
  );
};

const SectionHeading = ({ title, subtitle }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="text-zinc-400 text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
};

// --- Main Application ---
export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Modal states: null, 'feedback', 'buy', 'whatsapp'
  const [activeModal, setActiveModal] = useState(null);
  
  // Form states: 'idle', 'submitting', 'success'
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset form status when opening a new modal
  const openModal = (modalName) => {
    setFormStatus('idle');
    setActiveModal(modalName);
  };

  const handleFakeSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      // Auto close after showing success for a bit
      setTimeout(() => {
        if (activeModal !== 'buy') { // Let the buy modal stay open a bit longer for effect
          setActiveModal(null);
        }
      }, 2500);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-200 relative overflow-x-hidden">
      {/* Global Styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-100px) rotate(180deg); opacity: 0.8; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-float { animation: float infinite ease-in-out; }
        .animate-fade-in-up { animation: fade-in-up 0.4s ease-out forwards; }
        .animate-spin-slow { animation: spin-slow 3s linear infinite; }
        
        .glass-panel {
          background: rgba(24, 24, 27, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        
        /* Form inputs styling */
        .glass-input {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          transition: all 0.3s ease;
        }
        .glass-input:focus {
          outline: none;
          border-color: rgba(245, 158, 11, 0.8);
          box-shadow: 0 0 10px rgba(245, 158, 11, 0.2);
          background: rgba(0, 0, 0, 0.6);
        }
      `}</style>

      <Particles />

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              <Pickaxe className="text-zinc-950 w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-widest text-white">MEMORIALS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#lore" className="hover:text-amber-400 transition-colors">Lore</a>
            <a href="#rules" className="hover:text-amber-400 transition-colors">Rules</a>
            <a href="#stats" className="hover:text-amber-400 transition-colors">Stats</a>
            <button 
              onClick={() => openModal('whatsapp')}
              className="bg-zinc-100 text-zinc-950 px-5 py-2 rounded-sm font-semibold hover:bg-amber-400 transition-colors flex items-center gap-2"
            >
              Join Chat <MessageSquare className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-3xl rotate-12 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-3xl -rotate-12 blur-3xl"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-sm mb-8 animate-fade-in-up">
            <Star className="w-4 h-4" /> Premium Invite-Only Community
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-tight drop-shadow-2xl">
            LEGACIES BUILT IN <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500">
              OBSIDIAN & GOLD
            </span>
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Welcome to Memorials. A highly curated Minecraft group chat where architects, redstone engineers, and survival veterans document their greatest achievements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => openModal('buy')}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold rounded-sm flex items-center gap-2 transition-all hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
            >
              Enter the Server <ChevronRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 glass-panel hover:bg-white/10 text-white font-bold rounded-sm flex items-center gap-2 transition-all">
              View World Map <Map className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section id="rules" className="py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading 
            title="Server Manifesto" 
            subtitle="To maintain our premium environment, all members must adhere to these uncompromising standards." 
          />
          
          <div className="glass-panel rounded-xl p-8 md:p-12 border-l-4 border-l-amber-500">
            <ul className="space-y-8">
              {[
                { icon: AlertCircle, title: "No Spamming", text: "Keep the chat clean and legible. Flooding the group with repetitive messages, unprompted self-promotion, or excessive caps will result in an immediate mute." },
                { icon: BugOff, title: "No Cockroach Memes", text: "Seriously. We don't know how this started, but it ends here. Any sharing of cockroach-related imagery or memes is strictly prohibited." },
                { icon: ShieldAlert, title: "Zero Tolerance for Griefing", text: "Every block placed is part of someone's legacy. Unauthorized destruction, altering of builds, or theft from chests is a bannable offense." },
                { icon: Terminal, title: "Respect the Redstone", text: "Do not build lag-machines or unoptimized redstone clocks that run infinitely when not in use. Server performance is a collective responsibility." },
                { icon: Swords, title: "Consensual PvP Only", text: "Combat is only allowed in designated arenas or when all participating parties have explicitly agreed to it in chat beforehand." }
              ].map((rule, idx) => {
                const [ref, isVisible] = useScrollReveal();
                return (
                  <li 
                    key={idx} 
                    ref={ref}
                    className={`flex items-start gap-5 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                  >
                    <div className="w-10 h-10 rounded bg-zinc-800/80 flex items-center justify-center shrink-0 mt-1 border border-zinc-700/50">
                      <rule.icon className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-zinc-100 mb-1">{rule.title}</h4>
                      <p className="text-zinc-400 text-sm leading-relaxed">{rule.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24 relative z-10 bg-zinc-900/30 border-t border-zinc-800/50">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading 
            title="Hall of Records" 
            subtitle="Data-driven insights into our ever-expanding universe." 
          />

          {/* Premium Data Table */}
          <div className="glass-panel rounded-xl overflow-hidden border border-zinc-800/80 shadow-2xl">
            <div className="bg-zinc-900/80 px-6 py-4 border-b border-zinc-800 flex justify-between items-center">
              <h3 className="font-bold flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-400"/> Top Architects (Season 4)</h3>
              <span className="text-xs text-zinc-500">Updated Hourly</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-900/30 text-zinc-400 text-sm border-b border-zinc-800/50">
                    <th className="py-4 px-6 font-semibold">Rank</th>
                    <th className="py-4 px-6 font-semibold">Player Name</th>
                    <th className="py-4 px-6 font-semibold">Specialty</th>
                    <th className="py-4 px-6 font-semibold text-right">Hours Played</th>
                    <th className="py-4 px-6 font-semibold text-right">Monuments Built</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { rank: 1, name: "Chikku_Master", spec: "Redstone Engineering", hours: "1,204", builds: 12, top: true },
                    { rank: 2, name: "Bikku_Builder", spec: "Mega Architecture", hours: "980", builds: 15, top: true },
                    { rank: 3, name: "ObsidianKing", spec: "Terraforming", hours: "845", builds: 8 },
                    { rank: 4, name: "VoidWalker", spec: "Mob Farms", hours: "712", builds: 5 },
                    { rank: 5, name: "PixelCrafter", spec: "Interior Design", hours: "650", builds: 21 },
                  ].map((row, i) => (
                    <tr key={i} className={`border-b border-zinc-800/30 hover:bg-zinc-800/20 transition-colors ${row.top ? 'bg-amber-900/10' : ''}`}>
                      <td className="py-4 px-6 font-mono text-zinc-500">#{row.rank}</td>
                      <td className="py-4 px-6 font-medium text-zinc-200 flex items-center gap-2">
                        {row.top && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                        {row.name}
                      </td>
                      <td className="py-4 px-6 text-zinc-400">{row.spec}</td>
                      <td className="py-4 px-6 text-right font-mono text-zinc-300">{row.hours}</td>
                      <td className="py-4 px-6 text-right font-bold text-amber-500">{row.builds}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Feedback Button */}
      <button 
        onClick={() => openModal('feedback')}
        className="fixed bottom-8 right-8 z-40 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 p-4 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:scale-110 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all group"
        aria-label="Open Feedback"
      >
        <MessageSquarePlus className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>

      {/* --- MODALS OVERLAY --- */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-zinc-950/80 backdrop-blur-md overflow-y-auto pt-20 pb-10">
          <div className="relative w-full max-w-lg m-auto">
            
            {/* Modal: FEEDBACK */}
            {activeModal === 'feedback' && (
              <div className="glass-panel w-full rounded-2xl p-8 relative animate-fade-in-up border border-zinc-700/50 shadow-2xl">
                <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-zinc-500 hover:text-amber-400 transition-colors"><X className="w-6 h-6" /></button>
                {formStatus === 'success' ? (
                  <div className="text-center py-12 animate-fade-in-up">
                    <CheckCircle2 className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
                    <p className="text-zinc-400">Your feedback has been sent to the admins.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold text-amber-400 mb-2">Server Feedback</h3>
                    <p className="text-zinc-400 text-sm mb-6">Report a bug, suggest a feature, or leave a message.</p>
                    <form onSubmit={handleFakeSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">In-Game Name</label>
                        <input type="text" required className="w-full px-4 py-3 rounded-lg glass-input text-sm" placeholder="e.g. Chikku_Master" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Subject</label>
                        <select className="w-full px-4 py-3 rounded-lg glass-input text-sm appearance-none">
                          <option>Server Suggestion</option>
                          <option>Bug Report / Lag Issue</option>
                          <option>Report Griefing</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Message</label>
                        <textarea required rows="4" className="w-full px-4 py-3 rounded-lg glass-input text-sm resize-none" placeholder="Details..."></textarea>
                      </div>
                      <button type="submit" disabled={formStatus === 'submitting'} className="w-full py-3 mt-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-lg transition-colors flex justify-center items-center gap-2">
                        {formStatus === 'submitting' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit to Admins'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            )}

            {/* Modal: FAKE BUY MINECRAFT */}
            {activeModal === 'buy' && (
              <div className="glass-panel w-full rounded-2xl p-8 relative animate-fade-in-up border border-green-500/30 shadow-[0_0_50px_rgba(34,197,94,0.1)]">
                <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 transition-colors"><X className="w-6 h-6" /></button>
                
                {formStatus === 'success' ? (
                  <div className="text-center py-16 animate-fade-in-up">
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">Purchase Complete!</h3>
                    <p className="text-zinc-400 mb-6">Your Microsoft account has been granted Memorials Access.</p>
                    <button onClick={() => setActiveModal(null)} className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-md transition-colors">Close Window</button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-700">
                        <Pickaxe className="w-8 h-8 text-green-500" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">Minecraft</h3>
                        <p className="text-zinc-400 text-sm">Memorials Premium Edition</p>
                      </div>
                    </div>
                    
                    <div className="bg-zinc-900/50 rounded-lg p-4 mb-6 border border-zinc-800 flex justify-between items-center">
                      <span className="text-zinc-300">Total Due</span>
                      <span className="text-2xl font-black text-green-400">$29.99</span>
                    </div>

                    <form onSubmit={handleFakeSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Card Number</label>
                        <div className="relative">
                          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                          <input type="text" required pattern="\d{16}" title="16 digit card number" className="w-full pl-10 pr-4 py-3 rounded-lg glass-input text-sm font-mono" placeholder="0000 0000 0000 0000" maxLength="16" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Expiry</label>
                          <input type="text" required className="w-full px-4 py-3 rounded-lg glass-input text-sm font-mono" placeholder="MM/YY" maxLength="5" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">CVC</label>
                          <input type="password" required className="w-full px-4 py-3 rounded-lg glass-input text-sm font-mono" placeholder="123" maxLength="3" />
                        </div>
                      </div>
                      <button type="submit" disabled={formStatus === 'submitting'} className="w-full py-4 mt-6 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg transition-colors flex justify-center items-center gap-2 shadow-lg shadow-green-900/20">
                        {formStatus === 'submitting' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Pay & Download'}
                      </button>
                      <p className="text-center text-xs text-zinc-600 mt-4 flex items-center justify-center gap-1">
                        <Shield className="w-3 h-3" /> Secure 256-bit encryption
                      </p>
                    </form>
                  </>
                )}
              </div>
            )}

            {/* Modal: WHATSAPP INVITE */}
            {activeModal === 'whatsapp' && (
              <div className="glass-panel w-full max-w-sm mx-auto rounded-2xl p-8 relative animate-fade-in-up border border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.1)]">
                <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 transition-colors"><X className="w-6 h-6" /></button>
                
                {formStatus === 'success' ? (
                  <div className="text-center py-8 animate-fade-in-up">
                    <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Invite Sent</h3>
                    <p className="text-zinc-400 text-sm">Check your WhatsApp. An admin will message you shortly.</p>
                  </div>
                ) : (
                  <>
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4 border border-emerald-500/30">
                      <MessageSquare className="w-6 h-6 text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Join the Chat</h3>
                    <p className="text-zinc-400 text-sm mb-6">Enter your WhatsApp number to request an invite to the Memorials group.</p>
                    
                    <form onSubmit={handleFakeSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Phone Number</label>
                        <div className="flex gap-2">
                          <input type="text" className="w-20 px-3 py-3 rounded-lg glass-input text-sm text-center" defaultValue="+91" />
                          <input type="tel" required pattern="[0-9]{10}" title="10 digit phone number" className="flex-1 px-4 py-3 rounded-lg glass-input text-sm" placeholder="Phone Number" />
                        </div>
                      </div>
                      <button type="submit" disabled={formStatus === 'submitting'} className="w-full py-3 mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors flex justify-center items-center gap-2">
                        {formStatus === 'submitting' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Request Invite Link'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
