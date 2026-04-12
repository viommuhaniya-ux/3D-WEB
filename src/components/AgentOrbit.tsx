import { useEffect, useState } from 'react';

const agents = [
  {
    id: 'design',
    label: 'Design Agent',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="10" y="2" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="2" y="10" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="10" y="10" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
    status: 'Composing layout',
    color: '#0a0a0a',
    angle: -90,
  },
  {
    id: 'image',
    label: 'Image Agent',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="6.5" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M2 12l4-3.5 3 2.5 2.5-2 4.5 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    status: 'Generating visuals',
    color: '#0a0a0a',
    angle: 0,
  },
  {
    id: 'code',
    label: 'Code Agent',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M6 5l-4 4 4 4M12 5l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 3l-2 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    status: 'Writing components',
    color: '#0a0a0a',
    angle: 90,
  },
  {
    id: 'structure',
    label: 'Structure Agent',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="14" height="3" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="2" y="7.5" width="9" height="3" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="2" y="13" width="12" height="3" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
    status: 'Planning sections',
    color: '#0a0a0a',
    angle: 180,
  },
];

const RADIUS = 160;

export default function AgentOrbit() {
  const [activeAgent, setActiveAgent] = useState(0);
  const [typedText, setTypedText] = useState('');
  const prompt = 'Build a SaaS landing page for a productivity app...';

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAgent((prev) => (prev + 1) % agents.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setTypedText('');
    let i = 0;
    const timer = setInterval(() => {
      if (i <= prompt.length) {
        setTypedText(prompt.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 45);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-[#0a0a0a] shadow-[0_32px_80px_rgba(0,0,0,0.22)] border border-[#1a1a1a]" style={{ minHeight: 480 }}>
      {/* Subtle grid inside dark bg */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#28c840] animate-pulse-dot" />
          <span className="text-white/50 text-[11.5px] font-medium">4 agents active</span>
        </div>
        <div className="text-white/20 text-[11.5px]">synth.ai</div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center py-12 px-6">
        {/* Prompt input */}
        <div className="w-full max-w-lg mb-12">
          <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 flex items-start gap-3">
            <div className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 5h8M5 1v8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-white/70 text-[13px] font-light leading-relaxed">
                {typedText}
                <span className="inline-block w-0.5 h-3.5 bg-white/50 ml-0.5 animate-blink" />
              </p>
            </div>
          </div>
        </div>

        {/* Agent orbit */}
        <div className="relative flex items-center justify-center" style={{ width: RADIUS * 2 + 120, height: RADIUS * 2 + 120 }}>
          {/* Orbit ring */}
          <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${RADIUS * 2 + 120} ${RADIUS * 2 + 120}`}>
            <circle
              cx={(RADIUS * 2 + 120) / 2}
              cy={(RADIUS * 2 + 120) / 2}
              r={RADIUS}
              stroke="white"
              strokeWidth="0.5"
              strokeDasharray="4 6"
              fill="none"
              opacity="0.12"
            />
            {/* Connection lines from center to agents */}
            {agents.map((agent, i) => {
              const cx = (RADIUS * 2 + 120) / 2;
              const cy = (RADIUS * 2 + 120) / 2;
              const rad = (agent.angle * Math.PI) / 180;
              const ax = cx + RADIUS * Math.cos(rad);
              const ay = cy + RADIUS * Math.sin(rad);
              const isActive = i === activeAgent;
              return (
                <line
                  key={agent.id}
                  x1={cx} y1={cy}
                  x2={ax} y2={ay}
                  stroke="white"
                  strokeWidth={isActive ? '0.8' : '0.4'}
                  opacity={isActive ? 0.3 : 0.08}
                  style={{ transition: 'all 0.5s ease' }}
                />
              );
            })}
          </svg>

          {/* Center node */}
          <div className="relative z-10 w-20 h-20 rounded-2xl bg-white flex flex-col items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.15)]">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="6" cy="6" r="2" fill="#0a0a0a" />
              <circle cx="16" cy="6" r="2" fill="#0a0a0a" />
              <circle cx="11" cy="16" r="2" fill="#0a0a0a" />
              <line x1="6" y1="6" x2="16" y2="6" stroke="#0a0a0a" strokeWidth="1" />
              <line x1="6" y1="6" x2="11" y2="16" stroke="#0a0a0a" strokeWidth="1" />
              <line x1="16" y1="6" x2="11" y2="16" stroke="#0a0a0a" strokeWidth="1" />
            </svg>
            <span className="text-[9px] font-semibold text-[#0a0a0a] mt-1 tracking-wide">SYNTH</span>
          </div>

          {/* Agent nodes */}
          {agents.map((agent, i) => {
            const cx = (RADIUS * 2 + 120) / 2;
            const cy = (RADIUS * 2 + 120) / 2;
            const rad = (agent.angle * Math.PI) / 180;
            const ax = cx + RADIUS * Math.cos(rad);
            const ay = cy + RADIUS * Math.sin(rad);
            const isActive = i === activeAgent;

            return (
              <div
                key={agent.id}
                className="absolute flex flex-col items-center gap-1.5"
                style={{
                  left: ax,
                  top: ay,
                  transform: 'translate(-50%, -50%)',
                  transition: 'all 0.4s ease',
                }}
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-400 ${
                    isActive
                      ? 'bg-white text-[#0a0a0a] shadow-[0_0_24px_rgba(255,255,255,0.25)]'
                      : 'bg-white/8 text-white/40 border border-white/10'
                  }`}
                  style={{ backdropFilter: 'blur(10px)' }}
                >
                  {agent.icon}
                </div>
                <div
                  className={`transition-all duration-400 text-center ${
                    isActive ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <p className="text-white text-[10.5px] font-semibold whitespace-nowrap">{agent.label}</p>
                  {isActive && (
                    <p className="text-white/50 text-[9.5px] whitespace-nowrap mt-0.5">{agent.status}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom status bar */}
        <div className="mt-8 flex items-center gap-6">
          {agents.map((agent, i) => (
            <div key={agent.id} className="flex items-center gap-1.5">
              <div
                className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                  i === activeAgent ? 'bg-white animate-pulse-dot' : 'bg-white/20'
                }`}
              />
              <span className={`text-[11px] transition-colors duration-300 ${
                i === activeAgent ? 'text-white/70' : 'text-white/25'
              }`}>
                {agent.label.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
