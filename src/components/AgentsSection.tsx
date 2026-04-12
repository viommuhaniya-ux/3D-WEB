import { useState } from 'react';

const AGENTS = [
  { id:'design',    tag:'Aesthetic intelligence',    headline:'Design Agent',    body:'Crafts pixel-perfect layouts with balanced hierarchy, spacing, and visual rhythm — trained on thousands of premium designs.',   checks:['Layout composition','Color harmony','Typography pairing','Responsive grids'],  icon:(<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/><rect x="12" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/><rect x="2" y="12" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/><rect x="12" y="12" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/></svg>) },
  { id:'image',     tag:'Visual generation',         headline:'Image Agent',     body:"Generates and curates on-brand imagery, illustrations, and icons that align perfectly with your product's visual identity.",    checks:['Hero illustrations','Icon sets','Photo curation','Brand consistency'],          icon:(<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="2" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5"/><circle cx="7.5" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.3"/><path d="M2 15l5-4.5 4 3.5 3-2.5 6 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>) },
  { id:'code',      tag:'Production-ready output',   headline:'Code Agent',      body:'Writes clean, accessible, performant code in React, Vue, or plain HTML — with proper semantics, animations, and interactivity.',  checks:['React / Vue / HTML','CSS animations','Accessibility','Performance tuning'],     icon:(<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M7 6l-5 5 5 5M15 6l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M13 3l-4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>) },
  { id:'structure', tag:'Information architecture',  headline:'Structure Agent', body:'Plans the optimal page structure, content hierarchy, and navigation flow — ensuring users find what they need instantly.',        checks:['Page architecture','Content hierarchy','Navigation flows','SEO structure'],    icon:(<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="2" width="18" height="4" rx="2" stroke="currentColor" strokeWidth="1.5"/><rect x="2" y="9" width="12" height="4" rx="2" stroke="currentColor" strokeWidth="1.5"/><rect x="2" y="16" width="15" height="4" rx="2" stroke="currentColor" strokeWidth="1.5"/></svg>) },
];

function AgentCard({ agent, index }: { agent: typeof AGENTS[0]; index: number }) {
  const [inView, setInView] = useState(false);
  const ref = (el: HTMLDivElement|null) => {
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold:0.08 });
    obs.observe(el);
  };
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-20 ${isEven?'':'lg:flex-row-reverse'}`}
      style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(40px)', transition:'opacity 0.9s ease, transform 0.9s cubic-bezier(.22,1,.36,1)' }}>

      {/* Text */}
      <div className="flex-1 w-full lg:max-w-[480px]">
        <div className="inline-flex items-center gap-2 mb-4 sm:mb-6" style={{ opacity:inView?1:0, transition:'opacity 0.5s ease 0.1s' }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background:'var(--fg)' }} />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase" style={{ color:'var(--fg-faint)' }}>{agent.tag}</span>
        </div>
        <h3 className="font-black tracking-[-0.03em] leading-[1.05] mb-4"
          style={{ fontSize:'clamp(1.9rem,5vw,3rem)', color:'var(--fg)', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(16px)', transition:'opacity 0.6s ease 0.15s, transform 0.6s cubic-bezier(.22,1,.36,1) 0.15s' }}>
          {agent.headline}
        </h3>
        <p className="text-[14px] sm:text-[15px] leading-[1.7] mb-6" style={{ color:'var(--fg-faint)', opacity:inView?1:0, transition:'opacity 0.6s ease 0.22s' }}>{agent.body}</p>
        <div className="h-px mb-5" style={{ background:'var(--border)', transform:inView?'scaleX(1)':'scaleX(0)', transformOrigin:isEven?'left':'right', transition:'transform 0.7s cubic-bezier(.22,1,.36,1) 0.3s' }} />
        <ul className="space-y-3">
          {agent.checks.map((check,i) => (
            <li key={check} className="flex items-center gap-3"
              style={{ opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(-10px)', transition:`opacity 0.5s ease ${350+i*70}ms, transform 0.5s ease ${350+i*70}ms` }}>
              <div className="w-[18px] h-[18px] rounded-full border flex items-center justify-center flex-shrink-0"
                style={{ background:inView?'var(--fg)':'transparent', borderColor:inView?'var(--fg)':'var(--border-strong)', transition:`background 0.3s ease ${350+i*70}ms, border-color 0.3s ease ${350+i*70}ms` }}>
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 4l1.5 1.5 3.5-3" stroke="var(--bg)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
                    style={{ opacity:inView?1:0, transition:`opacity 0.2s ease ${450+i*70}ms` }} />
                </svg>
              </div>
              <span className="text-[13px] sm:text-[13.5px]" style={{ color:'var(--fg-muted)' }}>{check}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Dark visual — always dark regardless of theme */}
      <div className="flex-1 w-full lg:max-w-[520px]"
        style={{ opacity:inView?1:0, transform:inView?'translateX(0)':isEven?'translateX(28px)':'translateX(-28px)', transition:'opacity 0.9s cubic-bezier(.22,1,.36,1) 0.18s, transform 0.9s cubic-bezier(.22,1,.36,1) 0.18s' }}>
        <div className="relative rounded-2xl overflow-hidden" style={{ background:'linear-gradient(160deg,#111114 0%,#0a0a0d 100%)', border:'1px solid rgba(255,255,255,0.08)' }}>
          <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3 border-b border-white/[0.06] flex items-center justify-between">
            <span className="text-[10px] sm:text-[11px] font-semibold text-white/30 tracking-widest uppercase">{agent.headline}</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" style={{ animation:'pulse-dot 2s infinite' }} />
              <span className="text-[10px] text-white/30">Active</span>
            </div>
          </div>
          <div className="p-4 sm:p-6 flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-white/60" style={{ background:'rgba(255,255,255,0.05)' }}>
              {agent.icon}
            </div>
            <div className="w-full space-y-2.5">
              {agent.checks.map((check,i) => (
                <div key={check} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" style={{ animation:`pulse-dot ${0.8+i*0.2}s ease-in-out infinite ${i*150}ms` }} />
                  <div className="h-2 rounded-full bg-white/[0.08]" style={{ width:inView?`${60+i*8}%`:'0%', transition:`width 0.8s cubic-bezier(.22,1,.36,1) ${0.3+i*0.1}s` }} />
                  <span className="text-[9px] sm:text-[10px] text-white/30 whitespace-nowrap">{check}</span>
                </div>
              ))}
            </div>
            <div className="w-full rounded-xl border border-white/[0.06] px-3 sm:px-4 py-2.5 flex items-center gap-2" style={{ background:'rgba(255,255,255,0.02)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" style={{ animation:'pulse-dot 2s infinite' }} />
              <span className="text-[10px] sm:text-[11px] text-white/40">Processing...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AgentsSection() {
  const [hInView, setHInView] = useState(false);
  const hRef = (el: HTMLDivElement|null) => {
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHInView(true); obs.disconnect(); } }, { threshold:0.1 });
    obs.observe(el);
  };

  return (
    <section id="agents" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6" style={{ background:'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={hRef} className="mb-12 sm:mb-20 lg:mb-24">
          <div className="flex items-center gap-2 mb-4" style={{ opacity:hInView?1:0, transition:'opacity 0.5s ease' }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background:'var(--fg)' }} />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color:'var(--fg-placeholder)' }}>The team behind your build</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="font-black tracking-[-0.03em] leading-[1.0]"
              style={{ fontSize:'clamp(2.2rem,6vw,4.5rem)', color:'var(--fg)', opacity:hInView?1:0, transform:hInView?'translateY(0)':'translateY(20px)', transition:'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s' }}>
              Four agents,<br /><span style={{ color:'var(--fg-faint)' }}>one shared goal.</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] lg:max-w-xs leading-relaxed lg:text-right"
              style={{ color:'var(--fg-faint)', opacity:hInView?1:0, transition:'opacity 0.6s ease 0.2s' }}>
              Each agent is a specialist. Together they build things no single model could.
            </p>
          </div>
          <div className="mt-6 h-px" style={{ background:'var(--border)', transform:hInView?'scaleX(1)':'scaleX(0)', transformOrigin:'left', transition:'transform 0.9s cubic-bezier(.22,1,.36,1) 0.3s' }} />
        </div>
        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {AGENTS.map((agent,i) => <AgentCard key={agent.id} agent={agent} index={i} />)}
        </div>
      </div>
    </section>
  );
}
