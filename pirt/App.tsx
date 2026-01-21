import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  MessageCircle, 
  Send,
  BookOpen,
  Anchor,
  Compass,
  Zap,
  Shield,
  Map as MapIcon,
  Key,
  Award,
  Globe,
  Radio,
  ExternalLink,
  Eye,
  FileText,
  ImageIcon,
  Sparkles,
  RefreshCw,
  Skull,
  Snail,
  Flame,
  Wind,
  Search,
  Database,
  Lock,
  Unlock,
  ScanLine,
  Camera,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Music,
  Waves,
  Ship,
  Sun,
  Sword,
  Cloud,
  Moon,
  ChevronDown,
  ChevronUp,
  Target,
  BarChart,
  Hammer,
  Activity,
  Timer,
  Drum,
  Bell
} from 'lucide-react';
import { CHAPTERS, REALITY_CARDS, DEVIL_FRUITS, BREATHING_QUOTES } from './constants';
import { Chapter, ChatMessage, ChapterId, DecodedPoneglyph, DailyMission, DeepDiveResult, DeepIntel, HakiType, DevilFruit, BreathingQuote } from './types';
import { sendMessageToGuardian, decodePoneglyph, generateDailyMission, getChapterDeepDive, generateChapterVisual } from './services/geminiService';

// --- View State Types ---
type ViewState = 'dashboard' | 'archive' | 'decoder' | 'oracle';
type ModalTab = 'archive' | 'intel' | 'visual';

// --- Constants ---
const FREEDOM_LOOPS = [
  { id: 'nika', label: 'Nika Rhythm', icon: Drum, color: 'text-orange-500' },
  { id: 'sea', label: 'Eternal Sea', icon: Waves, color: 'text-blue-500' },
  { id: 'bell', label: 'Golden Bell', icon: Bell, color: 'text-gold-500' },
];

// --- Components ---

const Navbar = ({ currentView, setView }: { currentView: ViewState, setView: (v: ViewState) => void }) => {
  const navItems = [
    { id: 'dashboard', label: 'Grand Line', icon: Ship },
    { id: 'archive', label: 'Punk Records', icon: BookOpen },
    { id: 'decoder', label: 'Decoder', icon: Key },
    { id: 'oracle', label: 'Compass', icon: Compass },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white/80 dark:bg-slate-900/90 backdrop-blur-md border-t border-ocean-200 dark:border-slate-800 z-50 px-6 py-3 flex justify-around shadow-lg shadow-ocean-500/5 dark:shadow-none">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id as ViewState)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${
            currentView === item.id ? 'text-gold-500 scale-110 drop-shadow-sm' : 'text-ocean-400 dark:text-slate-500 hover:text-ocean-600 dark:hover:text-slate-300'
          }`}
        >
          <item.icon size={20} fill={currentView === item.id ? "currentColor" : "none"} />
          <span className="text-[10px] font-mono tracking-wider font-bold">{item.label.toUpperCase()}</span>
        </button>
      ))}
    </nav>
  );
};

const MarkdownText = ({ text }: { text: string }) => {
  if (!text) return null;
  const parts = text.split('\n');
  return (
    <div className="space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
      {parts.map((line, i) => {
        if (line.startsWith('## ')) return <h3 key={i} className="text-xl font-serif text-ocean-900 dark:text-white mt-6 mb-2 border-b border-ocean-200 dark:border-slate-700 pb-2 flex items-center gap-2"><Anchor size={16} className="text-gold-500"/>{line.replace('## ', '')}</h3>;
        if (line.startsWith('### ')) return <h4 key={i} className="text-lg font-serif text-gold-600 dark:text-gold-400 mt-4 mb-2">{line.replace('### ', '')}</h4>;
        if (line.startsWith('* ') || line.startsWith('- ')) {
            const safeContent = line.replace(/^[\*-] /, '').replace(/\*\*/g, '');
            return <li key={i} className="ml-4 list-disc marker:text-gold-500 pl-2">{safeContent}</li>;
        }
        if (line.trim() === '') return <br key={i} />;
        
        const content = line.split(/(\*\*.*?\*\*)/).map((part, j) => {
             if (part.startsWith('**') && part.endsWith('**')) {
                 return <strong key={j} className="text-ocean-800 dark:text-white font-bold">{part.slice(2, -2)}</strong>;
             }
             return part;
        });
        return <p key={i}>{content}</p>;
      })}
    </div>
  );
};

const SkullEyeAnimation = () => {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center mb-4 mx-auto scale-110 sm:scale-125">
      <style>{`
        @keyframes skull-split-left-fluid {
          0%, 15% { transform: translateX(0) rotate(0); }
          25%, 75% { transform: translateX(-42px) rotate(-15deg); }
          85%, 100% { transform: translateX(0) rotate(0); }
        }
        @keyframes skull-split-right-fluid {
          0%, 15% { transform: translateX(0) rotate(0); }
          25%, 75% { transform: translateX(42px) rotate(15deg); }
          85%, 100% { transform: translateX(0) rotate(0); }
        }
        @keyframes reveal-eye-fluid {
          0%, 20% { transform: scale(0.6) translateY(5px); opacity: 0; filter: blur(5px); }
          30%, 70% { transform: scale(1.15) translateY(0); opacity: 1; filter: blur(0); }
          80%, 100% { transform: scale(0.6) translateY(5px); opacity: 0; filter: blur(5px); }
        }
        @keyframes eye-breathe {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(234, 179, 8, 0.4)); }
          50% { transform: scale(1.05); filter: drop-shadow(0 0 30px rgba(234, 179, 8, 0.8)); }
        }
        @keyframes bone-float-fluid {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(2px, -3px) rotate(1deg); }
          66% { transform: translate(-2px, 1px) rotate(-1deg); }
        }
        @keyframes ring-expand-fluid {
          0% { transform: scale(0.4); opacity: 0; }
          50% { opacity: 0.3; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes iris-scan-fluid {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(1.5px, -1px); }
          66% { transform: translate(-1px, 1.5px); }
        }
        .anim-split-l { animation: skull-split-left-fluid 8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
        .anim-split-r { animation: skull-split-right-fluid 8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
        .anim-eye-reveal { animation: reveal-eye-fluid 8s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
        .anim-eye-pulse { animation: eye-breathe 3s ease-in-out infinite; }
        .anim-bones-fluid { animation: bone-float-fluid 10s ease-in-out infinite; }
        .anim-ring-fluid { animation: ring-expand-fluid 4s ease-out infinite; }
        .anim-iris-fluid { animation: iris-scan-fluid 6s ease-in-out infinite; }
      `}</style>
      
      <svg viewBox="0 0 160 160" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id="eyeDeepFluid" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: '#fef9c3', stopOpacity: 1 }} />
            <stop offset="60%" style={{ stopColor: '#eab308', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#854d0e', stopOpacity: 1 }} />
          </radialGradient>
        </defs>

        {/* 1. Background Bones Layer */}
        <g className="anim-bones-fluid" transform-origin="center">
          <g opacity="0.4" stroke="#475569" strokeWidth="8" strokeLinecap="round">
             <path d="M35 35 L125 125" />
             <path d="M125 35 L35 125" />
             <circle cx="32" cy="32" r="7" fill="#475569" />
             <circle cx="38" cy="28" r="7" fill="#475569" />
             <circle cx="128" cy="128" r="7" fill="#475569" />
             <circle cx="122" cy="132" r="7" fill="#475569" />
             <circle cx="128" cy="32" r="7" fill="#475569" />
             <circle cx="122" cy="28" r="7" fill="#475569" />
             <circle cx="32" cy="128" r="7" fill="#475569" />
             <circle cx="38" cy="132" r="7" fill="#475569" />
          </g>
        </g>

        {/* 2. Middle Layer: The Eye of Providence (Hidden behind skull) */}
        <g className="anim-eye-reveal" transform-origin="center">
           {/* Ambient Energy Rings */}
           <circle cx="80" cy="70" r="22" fill="none" stroke="#eab308" strokeWidth="0.5" className="anim-ring-fluid" opacity="0.5" />
           
           <g className="anim-eye-pulse" transform-origin="center">
              {/* Sacred Pyramid */}
              <path d="M80 30 L120 100 H40 Z" fill="#020617" stroke="#eab308" strokeWidth="3" strokeLinejoin="round" />
              
              {/* The Eye Detail */}
              <g transform="translate(80, 75)">
                <path d="M-22 0 Q0 -20 22 0 Q0 20 -22 0" fill="#0f172a" stroke="#ca8a04" strokeWidth="1.5" />
                <g className="anim-iris-fluid">
                   <circle cx="0" cy="0" r="8" fill="url(#eyeDeepFluid)" />
                   <circle cx="0" cy="0" r="3.5" fill="#020617" />
                   <circle cx="-2.5" cy="-2.5" r="1.5" fill="white" opacity="0.9" />
                </g>
              </g>

              {/* Divine Illumination Rays */}
              <g stroke="#eab308" strokeWidth="1.5" opacity="0.6" strokeLinecap="round">
                <line x1="80" y1="30" x2="80" y2="15" />
                <line x1="120" y1="100" x2="135" y2="112" />
                <line x1="40" y1="100" x2="25" y2="112" />
                <line x1="105" y1="52" x2="122" y2="42" />
                <line x1="55" y1="52" x2="38" y2="42" />
              </g>
           </g>
        </g>

        {/* 3. Foreground Layer: The Splitting Skull Doors */}
        <g transform="translate(80, 80)">
          {/* Left Skull Half */}
          <g className="anim-split-l">
            <path 
              d="M0 -35 C-30 -35 -45 -15 -45 15 C-45 35 -35 45 -25 50 L-25 65 H0 Z" 
              fill="white" 
              stroke="#0f172a" 
              strokeWidth="2.5" 
              className="dark:stroke-white" 
            />
            {/* Eye socket with inner depth shadow */}
            <circle cx="-20" cy="15" r="10" fill="#020617" />
            <path d="M-22 10 Q-20 8 -18 10" stroke="white" strokeWidth="1" opacity="0.2" fill="none" />
            {/* Detailed Teeth */}
            <line x1="-17" y1="53" x2="-17" y2="65" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-slate-900" />
            <line x1="-8" y1="53" x2="-8" y2="65" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-slate-900" />
          </g>

          {/* Right Skull Half */}
          <g className="anim-split-r">
            <path 
              d="M0 -35 C30 -35 45 -15 45 15 C45 35 35 45 25 50 L25 65 H0 Z" 
              fill="white" 
              stroke="#0f172a" 
              strokeWidth="2.5" 
              className="dark:stroke-white" 
            />
            {/* Eye socket with inner depth shadow */}
            <circle cx="20" cy="15" r="10" fill="#020617" />
            <path d="M18 10 Q20 8 22 10" stroke="white" strokeWidth="1" opacity="0.2" fill="none" />
            {/* Detailed Teeth */}
            <line x1="17" y1="53" x2="17" y2="65" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-slate-900" />
            <line x1="8" y1="53" x2="8" y2="65" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-slate-900" />
          </g>
          
          {/* Subtle centerline seam when closed */}
          <line x1="0" y1="-35" x2="0" y2="65" stroke="#0f172a" strokeWidth="1" opacity="0.2" className="dark:stroke-white" />
        </g>
      </svg>
    </div>
  );
};

// THE HERO COMPONENT: Using the correct visual "Pirate's Code" book image as a looping loop without text obscuring it
const CinematicPirateHero = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex flex-col items-center mb-12 animate-fade-in">
       <div className="relative w-full rounded-3xl overflow-hidden shadow-[0_45px_120px_rgba(0,0,0,1)] border-2 border-gold-500/10 bg-black transition-all duration-700">
          <style>{`
             @keyframes book-shimmer {
               0% { transform: translateX(-150%) skewX(-30deg); opacity: 0; }
               40% { opacity: 0.8; }
               70% { transform: translateX(150%) skewX(-30deg); opacity: 0; }
               100% { transform: translateX(150%) skewX(-30deg); opacity: 0; }
             }
             @keyframes aura-breath {
               0%, 100% { filter: drop-shadow(0 0 30px rgba(234, 179, 8, 0.2)); transform: scale(1) translateY(0); }
               50% { filter: drop-shadow(0 0 70px rgba(234, 179, 8, 0.5)); transform: scale(1.02) translateY(-5px); }
             }
             .visual-aura {
               animation: aura-breath 10s ease-in-out infinite;
             }
             .visual-shimmer {
               animation: book-shimmer 7s ease-in-out infinite;
             }
          `}</style>

          {/* Outer Deep Aura Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-gold-500/15 via-transparent to-blue-500/15 pointer-events-none" />

          {/* THE HERO IMAGE: Pirate's Code Hidden Letter Book provided by User */}
          <div className="relative w-full aspect-[4/3] flex items-center justify-center p-0 bg-slate-950/50">
              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50">
                   <RefreshCw className="text-gold-500 animate-spin mb-4" size={32} />
                   <span className="text-gold-500 font-mono text-[10px] tracking-widest uppercase">Initializing...</span>
                </div>
              )}
              <img 
                src="https://drive.google.com/uc?export=view&id=1p4nemBtIV965jOq1WCFBAr26eg6_e9zN" 
                alt="Pirate's Code: Hidden Letter Artifact" 
                className={`w-full h-full object-contain relative z-10 transition-all duration-1000 visual-aura ${loading ? 'opacity-0' : 'opacity-100'}`}
                referrerPolicy="no-referrer"
                onLoad={() => setLoading(false)}
                onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    if (target.src !== `https://drive.google.com/thumbnail?id=1p4nemBtIV965jOq1WCFBAr26eg6_e9zN&sz=w1920`) {
                       target.src = `https://drive.google.com/thumbnail?id=1p4nemBtIV965jOq1WCFBAr26eg6_e9zN&sz=w1920`;
                    } else {
                       setLoading(false);
                    }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20 z-15" />
          </div>

          {/* Light Sweep Layer */}
          <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
             <div className="absolute top-0 bottom-0 w-80 bg-gradient-to-r from-transparent via-white/10 to-transparent visual-shimmer" />
          </div>

          {/* Grain Texture Overlay */}
          <div className="absolute inset-0 z-40 pointer-events-none opacity-[0.05] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
       </div>

       {/* Title Below the Visual */}
       <div className="mt-8 text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-serif font-black text-ocean-900 dark:text-white tracking-widest uppercase flex items-center gap-3 justify-center">
             Pirate's Code 🏴‍☠️ 2.0
          </h2>
          <div className="flex items-center justify-center gap-2 text-gold-600 dark:text-gold-400 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">
             <div className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse"></div>
             Archive Decrypted
          </div>
       </div>
    </div>
  );
};

const FreedomRhythmDial = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [activeLoops, setActiveLoops] = useState<Set<string>>(new Set());
  const schedulersRef = useRef<Map<string, number>>(new Map());

  const NOTES = [
    { freq: 146.83, name: 'D3' }, 
    { freq: 174.61, name: 'F3' },
    { freq: 196.00, name: 'G3' },
    { freq: 220.00, name: 'A3' },
    { freq: 261.63, name: 'C4' },
    { freq: 293.66, name: 'D4' },
    { freq: 349.23, name: 'F4' },
    { freq: 392.00, name: 'G4' },
    { freq: 440.00, name: 'A4' },
  ];

  const initAudio = () => {
    if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playSynthesizedDrum = (type: 'kick' | 'snare' | 'bell' | 'drone', time: number) => {
      const ctx = initAudio();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'kick') {
          osc.frequency.setValueAtTime(150, time);
          osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.5);
          gain.gain.setValueAtTime(0.5, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.5);
          osc.start(time);
          osc.stop(time + 0.5);
      } else if (type === 'drone') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(55, time); 
          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(0.05, time + 1);
          gain.gain.linearRampToValueAtTime(0, time + 4);
          osc.start(time);
          osc.stop(time + 4);
      } else if (type === 'bell') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(880, time);
          gain.gain.setValueAtTime(0.1, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 1.5);
          osc.start(time);
          osc.stop(time + 1.5);
      }
  };

  const toggleLoop = (loopId: string) => {
      const newLoops = new Set(activeLoops);
      if (newLoops.has(loopId)) {
          newLoops.delete(loopId);
          if (schedulersRef.current.has(loopId)) {
              window.clearInterval(schedulersRef.current.get(loopId));
              schedulersRef.current.delete(loopId);
          }
      } else {
          newLoops.add(loopId);
          initAudio();
          let intervalId: number;
          if (loopId === 'nika') {
              let step = 0;
              intervalId = window.setInterval(() => {
                  const ctx = audioCtxRef.current;
                  if (!ctx) return;
                  const t = ctx.currentTime;
                  if (step % 4 === 0) playSynthesizedDrum('kick', t);
                  if (step % 4 === 2) playSynthesizedDrum('kick', t + 0.15); 
                  step++;
              }, 500); 
          } else if (loopId === 'sea') {
              intervalId = window.setInterval(() => {
                  const ctx = audioCtxRef.current;
                  if (ctx) playSynthesizedDrum('drone', ctx.currentTime);
              }, 4000);
          } else {
               intervalId = window.setInterval(() => {
                  const ctx = audioCtxRef.current;
                  if (ctx) playSynthesizedDrum('bell', ctx.currentTime);
              }, 2000);
          }
          schedulersRef.current.set(loopId, intervalId);
      }
      setActiveLoops(newLoops);
  };

  useEffect(() => {
      return () => {
          schedulersRef.current.forEach(id => window.clearInterval(id));
      };
  }, []);

  const playNote = (freq: number) => {
    try {
      const ctx = initAudio();
      const t = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.connect(ctx.destination);
      masterGain.gain.setValueAtTime(0, t);
      masterGain.gain.linearRampToValueAtTime(0.3, t + 0.02);
      masterGain.gain.exponentialRampToValueAtTime(0.001, t + 3);
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = freq;
      osc1.connect(masterGain);
      osc1.start(t);
      osc1.stop(t + 3.5);
      setTimeout(() => { masterGain.disconnect(); }, 3500);
    } catch(e) { console.error("Audio error", e); }
  };

  const getPositionStyle = (index: number) => {
      if (index === 0) return { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' };
      const totalRadialNotes = 8;
      const angleDeg = (index - 1) * (360 / totalRadialNotes) - 90;
      const angleRad = angleDeg * (Math.PI / 180);
      const radius = 38; 
      return { left: `${50 + radius * Math.cos(angleRad)}%`, top: `${50 + radius * Math.sin(angleRad)}%`, transform: 'translate(-50%, -50%)' };
  };

  return (
    <div className="w-full flex flex-col items-center gap-8 py-8 border-t border-ocean-100 dark:border-slate-800 relative">
       <div className="text-center">
           <h3 className="text-lg font-serif font-bold text-ocean-900 dark:text-white tracking-widest uppercase mb-1">LIBERATION RHYTHM</h3>
           <p className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em]">The Frequency of the Free</p>
       </div>
       <div className="flex gap-3">
           {FREEDOM_LOOPS.map((loop) => (
               <button
                    key={loop.id}
                    onClick={() => toggleLoop(loop.id)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-300 w-24 ${
                        activeLoops.has(loop.id) ? 'bg-white dark:bg-slate-800 border-gold-400 shadow-xl' : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                    }`}
               >
                   <loop.icon size={18} className={activeLoops.has(loop.id) ? loop.color : 'text-slate-400'} />
                   <span className="text-[8px] font-bold tracking-wider uppercase">{loop.label.split(' ')[0]}</span>
               </button>
           ))}
       </div>
       <div className="w-full aspect-square max-w-[300px] relative mt-4">
           <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white to-purple-50 dark:from-slate-800 dark:to-purple-900/10 border-4 border-white dark:border-slate-700 shadow-2xl flex items-center justify-center">
                <Sun size={120} className="opacity-10 text-gold-500" />
           </div>
           {NOTES.map((note, i) => (
                <button
                    key={i}
                    style={getPositionStyle(i)}
                    onMouseDown={() => playNote(note.freq)}
                    className={`absolute w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-600 shadow-md active:scale-90 transition-transform ${i === 0 ? 'w-20 h-20 bg-gold-50 dark:bg-gold-900/20' : ''}`}
                >
                    {i === 0 ? <Sun size={24} className="text-gold-500" /> : <span className="text-[9px] font-mono text-slate-400">{note.name}</span>}
                </button>
           ))}
       </div>
    </div>
  );
};

const DashboardView = ({ bounty, isDarkMode }: { bounty: number, isDarkMode: boolean }) => {
  const [mission, setMission] = useState<DailyMission | null>(null);
  const [mood, setMood] = useState('');
  const [loading, setLoading] = useState(false);
  const panelClass = isDarkMode ? "glass-panel-dark" : "glass-panel";

  const handleGetMission = async () => {
    if (!mood) return;
    setLoading(true);
    const result = await generateDailyMission(mood);
    setMission(result);
    setLoading(false);
  };

  return (
    <div className="space-y-12 pb-24">
      <div className="text-center space-y-4 pt-8 animate-fade-in relative">
          <SkullEyeAnimation />
          <h1 className="text-4xl font-serif font-black text-ocean-900 dark:text-white tracking-widest uppercase">
             PIRATE'S CODE
          </h1>
          <p className="text-gold-600 dark:text-gold-400 font-mono text-xs tracking-[0.3em] uppercase font-bold">
             Truth in the Modern Era
          </p>
      </div>

      <CinematicPirateHero />

      <div className={`${panelClass} p-8 rounded-2xl relative overflow-hidden group hover:shadow-xl transition-shadow border border-ocean-100 dark:border-slate-800`}>
          <h3 className="text-lg font-serif text-ocean-800 dark:text-white mb-4 flex items-center gap-2 border-b border-ocean-100 dark:border-slate-700 pb-2 uppercase tracking-widest font-bold">
             <Zap size={18} className="text-gold-500" /> The Execution Gap
          </h3>
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
             The difference between those who stay in the cage and those who sail is the **Gap**. Luffy acts immediately. The Matrix wants you to overthink until you are paralyzed.
          </p>
      </div>

      <div className={`${panelClass} p-6 rounded-xl relative`}>
        <div className="flex items-center gap-3 mb-4">
          <MapIcon className="text-ocean-500 w-6 h-6" />
          <h3 className="text-xl font-serif text-ocean-900 dark:text-white uppercase tracking-widest">Log Pose</h3>
        </div>
        {!mission ? (
          <div className="space-y-4">
            <textarea 
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="How are they trying to bind you today? (Fear, debt, doubt...)"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none font-mono"
              rows={2}
            />
            <button onClick={handleGetMission} disabled={loading || !mood} className="w-full py-4 bg-ocean-600 text-white font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 tracking-[0.2em]">
              {loading ? <RefreshCw className="animate-spin" size={16}/> : <Ship size={16} />}
              {loading ? 'ANALYZING...' : 'SET COURSE'}
            </button>
          </div>
        ) : (
          <div className="animate-fade-in space-y-6">
            <h4 className="text-gold-600 dark:text-gold-400 font-bold text-lg font-serif uppercase tracking-widest">{mission.title}</h4>
            <div className="bg-ocean-50 dark:bg-ocean-900/20 p-4 rounded-lg border border-ocean-100 dark:border-ocean-800">
               <p className="text-slate-800 dark:text-slate-200 italic font-serif leading-relaxed text-sm">"{mission.mindsetShift}"</p>
            </div>
            <div className="space-y-4 text-xs">
                <div><h5 className="font-bold text-slate-700 dark:text-slate-300 mb-1">PROPOSITION</h5><p>{mission.proposition}</p></div>
                <div><h5 className="font-bold text-slate-700 dark:text-slate-300 mb-1">EXECUTION</h5><p>{mission.execution}</p></div>
                <div><h5 className="font-bold text-slate-700 dark:text-slate-300 mb-1">ANALYSIS</h5><p>{mission.analysis}</p></div>
            </div>
            <button onClick={() => setMission(null)} className="w-full py-2 text-xs text-slate-400 hover:text-red-500 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">Abandon Course</button>
          </div>
        )}
      </div>
      <FreedomRhythmDial />
    </div>
  );
};

const DecoderView = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<DecodedPoneglyph | null>(null);
  const [loading, setLoading] = useState(false);
  const handleDecode = async () => {
    if (!inputText) return;
    setLoading(true);
    const data = await decodePoneglyph(inputText);
    setResult(data);
    setLoading(false);
  };
  return (
    <div className="pb-24 space-y-6">
      <div className="text-center mb-8 pt-8 uppercase tracking-widest">
        <h2 className="text-2xl font-serif text-ocean-900 dark:text-white flex items-center justify-center gap-2">
          <Key className="w-6 h-6 text-gold-500" /> Voice of All Things
        </h2>
      </div>
      <div className={`${isDarkMode ? "glass-panel-dark" : "glass-panel"} p-4 rounded-xl`}>
        <textarea value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Paste text here to decode manipulation..." className="w-full h-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded p-3 text-sm focus:outline-none font-mono" />
        <button onClick={handleDecode} disabled={loading || !inputText} className="w-full mt-4 py-4 bg-ocean-600 text-white font-bold rounded shadow-lg tracking-[0.2em]">{loading ? 'DECRYPTING...' : 'DECODE'}</button>
      </div>
      {result && (
        <div className="space-y-4">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-5 rounded-lg">
            <h4 className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-xs mb-2 uppercase tracking-widest">Hidden Agenda</h4>
            <p className="text-slate-800 dark:text-slate-200 text-sm">{result.hiddenAgenda}</p>
          </div>
          <div className="bg-gold-50 dark:bg-yellow-900/20 border border-gold-200 dark:border-yellow-700 p-5 rounded-lg">
            <h4 className="flex items-center gap-2 text-gold-600 dark:text-gold-400 font-bold text-xs mb-2 uppercase tracking-widest">Pirate Re-frame</h4>
            <p className="text-ocean-900 dark:text-white text-lg font-serif italic mb-3">"{result.rebelResponse}"</p>
            <p className="text-slate-700 dark:text-slate-300 text-sm">{result.liberationStrategy}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const ArchiveView = ({ openChapter, readIds, isDarkMode }: { openChapter: (c: Chapter) => void, readIds: Set<string>, isDarkMode: boolean }) => {
  return (
    <div className="pb-24">
      <div className="sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-ocean-100 dark:border-slate-800 pb-4 pt-2 -mx-6 px-6 mb-6">
        <h2 className="text-xl font-serif text-ocean-900 dark:text-white flex items-center gap-2 mb-4 uppercase tracking-widest font-bold"><Database size={20} className="text-gold-500" /> Punk Records</h2>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {CHAPTERS.map((chapter) => (
          <button key={chapter.id} onClick={() => openChapter(chapter)} className={`group relative w-full rounded-xl overflow-hidden border-2 transition-all duration-500 bg-slate-900 ${readIds.has(chapter.id) ? 'border-gold-400 shadow-xl' : 'border-slate-800'}`}>
              <div className="relative w-full aspect-video">
                 <img src={chapter.imageUrl} alt={chapter.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                 <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h3 className="font-serif text-xl text-white uppercase tracking-wider font-bold">{chapter.title}</h3>
                    <p className="text-xs text-slate-300 line-clamp-1">{chapter.description}</p>
                 </div>
              </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const OracleView = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const [card, setCard] = useState<{title: string, desc: string} | null>(null);
  const [shuffling, setShuffling] = useState(false);
  const draw = () => {
    setShuffling(true);
    setTimeout(() => {
      setCard(REALITY_CARDS[Math.floor(Math.random() * REALITY_CARDS.length)]);
      setShuffling(false);
    }, 1500);
  };
  return (
    <div className="pb-24 min-h-[70vh] flex flex-col items-center justify-center pt-8">
      <h2 className="text-2xl font-serif text-ocean-900 dark:text-white uppercase tracking-widest mb-8 font-bold">Vivre Card Oracle</h2>
      {!card && !shuffling ? (
         <button onClick={draw} className="w-64 h-96 bg-ocean-900 border-4 border-white rounded-xl flex flex-col items-center justify-center gap-4 shadow-2xl">
             <Compass size={64} className="text-ocean-400" />
             <span className="font-mono text-[10px] text-ocean-400 tracking-[0.4em] uppercase">Draw Your Path</span>
         </button>
      ) : (
        <div className="perspective-1000">
           {shuffling ? <div className="w-64 h-96 bg-ocean-900 border-4 border-gold-400 rounded-xl animate-pulse" /> : (
               <div className="w-72 bg-white dark:bg-slate-800 border border-gold-200 p-8 rounded-xl text-center shadow-2xl flex flex-col items-center animate-fade-in">
                  <h3 className="text-2xl font-serif text-ocean-900 dark:text-white mb-6 leading-tight border-b-2 border-gold-100 pb-4 w-full uppercase font-bold">{card?.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 font-serif italic text-sm mb-8">"{card?.desc}"</p>
                  <button onClick={() => setCard(null)} className="text-xs text-slate-400 flex items-center gap-2 uppercase tracking-widest"><RefreshCw size={12} /> Draw Another</button>
               </div>
           )}
        </div>
      )}
    </div>
  );
};

const ChapterReader = ({ chapter, onClose }: { chapter: Chapter, onClose: () => void }) => {
    return (
        <div className="fixed inset-0 z-[60] bg-white dark:bg-slate-950 flex flex-col animate-fade-in overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b border-ocean-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-950 z-10">
                <h3 className="font-serif font-bold text-ocean-900 dark:text-white uppercase tracking-widest">{chapter.title}</h3>
                <button onClick={onClose} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full"><X size={20} className="text-slate-600 dark:text-slate-300" /></button>
            </div>
            <div className="p-6 pb-24 max-w-lg mx-auto w-full">
                <img src={chapter.imageUrl} className="w-full rounded-xl mb-6 shadow-xl" alt="Cover" referrerPolicy="no-referrer" />
                <MarkdownText text={chapter.content} />
            </div>
        </div>
    );
};

const App = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [bounty, setBounty] = useState(100);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'model', text: 'Puru puru puru... I am listening.', timestamp: Date.now() }]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  useEffect(() => { if (isChatOpen) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isChatOpen]);

  const handleChatSend = async () => {
    if (!chatInput.trim()) return;
    setMessages(p => [...p, { role: 'user', text: chatInput, timestamp: Date.now() }]);
    setChatInput('');
    setChatLoading(true);
    const response = await sendMessageToGuardian(chatInput);
    setMessages(p => [...p, { role: 'model', text: response, timestamp: Date.now() }]);
    setChatLoading(false);
  };

  const handleOpenChapter = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    if (!readIds.has(chapter.id)) {
        setReadIds(prev => new Set(prev).add(chapter.id));
        setBounty(prev => prev + 1000000); 
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 font-sans">
        <div className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center pointer-events-none">
             <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-ocean-200 dark:border-slate-700 shadow-xl pointer-events-auto flex items-center gap-2">
                 <span className="font-mono font-bold text-ocean-900 dark:text-white text-xs">{bounty.toLocaleString()} ฿</span>
             </div>
             <button onClick={() => setIsDarkMode(!isDarkMode)} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-2 rounded-full border border-ocean-200 dark:border-slate-700 shadow-xl pointer-events-auto dark:text-white">
                 {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
             </button>
        </div>
        <main className="max-w-md mx-auto min-h-screen px-6 pt-20">
            {view === 'dashboard' && <DashboardView bounty={bounty} isDarkMode={isDarkMode} />}
            {view === 'archive' && <ArchiveView openChapter={handleOpenChapter} readIds={readIds} isDarkMode={isDarkMode} />}
            {view === 'decoder' && <DecoderView isDarkMode={isDarkMode} />}
            {view === 'oracle' && <OracleView isDarkMode={isDarkMode} />}
        </main>
        <Navbar currentView={view} setView={setView} />
        {selectedChapter && <ChapterReader chapter={selectedChapter} onClose={() => setSelectedChapter(null)} />}
        {isChatOpen && (
            <div className="fixed inset-x-0 bottom-[80px] mx-auto w-[90%] max-w-md h-[400px] bg-white dark:bg-slate-900 border-2 border-ocean-500 rounded-2xl z-50 flex flex-col shadow-2xl animate-fade-in">
                <div className="p-3 bg-ocean-500 flex justify-between items-center rounded-t-xl">
                    <div className="flex items-center gap-2"><Snail className="text-white" size={24} /><span className="text-white font-mono text-[10px] font-bold uppercase tracking-widest">Signal: Connected</span></div>
                    <button onClick={() => setIsChatOpen(false)}><X size={16} className="text-white" /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
                    {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-3 rounded-xl text-xs ${m.role === 'user' ? 'bg-ocean-500 text-white' : 'bg-white dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'}`}><MarkdownText text={m.text} /></div>
                        </div>
                    ))}
                    {chatLoading && <div className="text-[10px] text-slate-400 font-mono">Puru puru puru...</div>}
                    <div ref={chatEndRef} />
                </div>
                <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                    <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleChatSend()} className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-lg px-3 py-2 text-sm focus:ring-0" placeholder="Speak to the snail..." />
                    <button onClick={handleChatSend} className="p-2 bg-ocean-500 text-white rounded-lg"><Send size={16} /></button>
                </div>
            </div>
        )}
        {!isChatOpen && (
            <button onClick={() => setIsChatOpen(true)} className="fixed bottom-24 right-6 w-14 h-14 bg-ocean-500 rounded-full flex items-center justify-center text-white shadow-2xl z-40 border-4 border-white dark:border-slate-950 transition-transform hover:scale-110">
            <Snail size={28} />
            </button>
        )}
    </div>
  );
};

export default App;