import { useState, useEffect } from 'react';

const AGENTS = [
  { name: 'Design Agent',    sub: 'Composing layout',   icon: '🎨', progress: 88 },
  { name: 'Image Agent',     sub: 'Generating visuals', icon: '🖼', progress: 72 },
  { name: 'Code Agent',      sub: 'Writing components', icon: '</>', progress: 95 },
  { name: 'Structure Agent', sub: 'Planning sections',  icon: '⚡', progress: 61 },
];

export default function HeroMockup() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % AGENTS.length), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)', background: 'var(--bg-card)' }}>
      {/* Title bar */}
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-[11px] max-w-[200px] w-full justify-center"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--fg-placeholder)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
            synth.ai/workspace
          </div>
        </div>
        <div className="w-12 sm:w-16" />
      </div>

      {/* Body */}
      <div className="flex" style={{ minHeight: 220 }}>
        {/* Sidebar */}
        <div className="hidden sm:flex w-36 lg:w-44 border-r p-3 lg:p-4 flex-col gap-2 flex-shrink-0"
          style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
          <div className="text-[9px] lg:text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--fg-placeholder)' }}>Workspace</div>
          {['Dashboard','Projects','Deploy','Analytics'].map((item,i) => (
            <div key={item} className={`flex items-center gap-2 px-2 lg:px-3 py-1.5 lg:py-2 rounded-xl text-[11px] lg:text-[12px] font-medium transition-all duration-200`}
              style={ i===0 ? { background:'var(--fg)', color:'var(--bg)' } : { color:'var(--fg-faint)' } }>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: i===0 ? 'var(--bg)' : 'var(--border-strong)' }} />
              {item}
            </div>
          ))}
          <div className="mt-auto">
            <div className="rounded-xl p-2.5 lg:p-3" style={{ background: 'var(--fg)', color: 'var(--bg)' }}>
              <div className="text-[9px] lg:text-[10px] font-bold mb-1">AI Working</div>
              <div className="text-[9px] lg:text-[10px] opacity-50">4 agents active</div>
              <div className="mt-2 flex gap-1">
                {[...Array(4)].map((_,i) => (
                  <div key={i} className="flex-1 h-1 rounded-full bg-current opacity-30"
                    style={{ animation:`pulse-dot ${.8+i*.25}s ease-in-out infinite ${i*120}ms` }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="flex-1 p-3 sm:p-4 lg:p-5">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <div className="font-bold text-[13px] sm:text-[15px]" style={{ color: 'var(--fg)' }}>Agent Status</div>
              <div className="text-[10px] sm:text-[11px] mt-0.5" style={{ color: 'var(--fg-placeholder)' }}>4 active · building</div>
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg"
              style={{ background: 'var(--fg)', color: 'var(--bg)' }}>Live</div>
          </div>
          <div className="space-y-2 sm:space-y-3">
            {AGENTS.map((agent,i) => (
              <div key={agent.name} className="border rounded-xl p-2 sm:p-3 transition-all duration-300"
                style={{ borderColor: i===active ? 'var(--fg)' : 'var(--border)', background: i===active ? 'var(--bg-muted)' : 'var(--bg-card)' }}>
                <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[12px] sm:text-[14px]">{agent.icon}</span>
                    <span className="text-[11px] sm:text-[12px] font-semibold" style={{ color: i===active ? 'var(--fg)' : 'var(--fg-faint)' }}>{agent.name}</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold" style={{ color: i===active ? 'var(--fg)' : 'var(--fg-placeholder)' }}>{agent.progress}%</span>
                </div>
                <div className="h-1 sm:h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-faint)' }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width:`${agent.progress}%`, background: i===active ? 'var(--fg)' : 'var(--border-strong)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Toast */}
        <div className="absolute bottom-3 right-3 rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2 animate-float"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}>
          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#22c55e] flex items-center justify-center">
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div>
            <div className="text-[10px] sm:text-[11px] font-bold" style={{ color: 'var(--fg)' }}>Deployed!</div>
            <div className="text-[9px] sm:text-[10px]" style={{ color: 'var(--fg-faint)' }}>2.4s · CDN</div>
          </div>
        </div>
      </div>
    </div>
  );
}
