import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleCanvas from './ParticleCanvas';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const PROMPT_COLORS = ['#6366f1', '#8b5cf6', '#0ea5e9', '#10b981', '#f59e0b'];
const PROMPTS = [
  'a SaaS landing page',
  'an e-commerce store',
  'a portfolio website',
  'a mobile app UI',
  'a dashboard interface',
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = PROMPTS[idx];
    let timer: ReturnType<typeof setTimeout>;
    if (!deleting && text.length < target.length)
      timer = setTimeout(() => setText(target.slice(0, text.length + 1)), 58);
    else if (!deleting && text.length === target.length)
      timer = setTimeout(() => setDeleting(true), 2000);
    else if (deleting && text.length > 0)
      timer = setTimeout(() => setText(text.slice(0, -1)), 32);
    else { setDeleting(false); setIdx((i) => (i + 1) % PROMPTS.length); }
    return () => clearTimeout(timer);
  }, [text, deleting, idx]);

  // GSAP parallax for blobs + cinematic exit
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Blob parallax — blobs move at different rates
      if (blob1Ref.current) {
        gsap.to(blob1Ref.current, {
          y: -120,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (blob2Ref.current) {
        gsap.to(blob2Ref.current, {
          y: -80,
          x: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Cinematic exit — hero content fades and scales down on scroll
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -60,
          opacity: 0.3,
          scale: 0.97,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '60% top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = cardRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setTiltX(((e.clientY - r.top - r.height / 2) / r.height) * 8);
    setTiltY(-(((e.clientX - r.left - r.width / 2) / r.width) * 8));
  };
  const onMouseLeave = () => { setTiltX(0); setTiltY(0); };

  return (
    <section
      ref={sectionRef}
      className="relative pt-28 sm:pt-32 lg:pt-[130px] pb-12 sm:pb-16 px-4 sm:px-6 text-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      <div className="absolute inset-0 pointer-events-none"><ParticleCanvas /></div>

      {/* Ambient blobs — parallax-enabled */}
      <div ref={blob1Ref} className="absolute -top-40 -left-40 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full pointer-events-none parallax-layer"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 65%)', filter: 'blur(60px)', animation: 'float-y2 12s ease-in-out infinite' }} />
      <div ref={blob2Ref} className="absolute -bottom-40 -right-40 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full pointer-events-none parallax-layer"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)', filter: 'blur(60px)', animation: 'float-y 10s ease-in-out infinite 2s' }} />

      <div ref={contentRef} className="relative z-10 max-w-4xl mx-auto">

        {/* Badge */}
        <div className="animate-fade-up" style={{ animationFillMode: 'both' }}>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-10"
            style={{ border: '1px solid var(--border-strong)', background: 'var(--badge-bg)', backdropFilter: 'blur(12px)', boxShadow: '0 2px 16px rgba(0,0,0,0.2)' }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" style={{ animation: 'pulse-ring 1.8s ease-out infinite' }} />
              <span className="relative w-2 h-2 rounded-full bg-[#22c55e]" />
            </span>
            <span className="text-[13px] font-bold tracking-tight" style={{ color: 'var(--fg)' }}>Multi-agent AI is here</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4.5L10.5 7 8 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fg)' }} />
            </svg>
          </div>
        </div>

        {/* Headline */}
        <h1 className="mb-6">
          <span className="block font-black leading-[1.0] tracking-[-0.04em] animate-fade-up delay-100"
            style={{ fontSize: 'clamp(2.6rem,8vw,6rem)', color: 'var(--fg)', animationFillMode: 'both' }}>
            Build apps with
          </span>
          <span className="block leading-[1.1] tracking-[-0.02em] italic font-light mt-1 animate-fade-up delay-200"
            style={{ fontSize: 'clamp(2.2rem,7vw,5.2rem)', fontFamily: "'Playfair Display', serif", color: 'var(--fg-faint)', animationFillMode: 'both' }}>
            collective intelligence
          </span>
        </h1>

        {/* Typewriter */}
        <div className="animate-fade-up delay-300" style={{ animationFillMode: 'both' }}>
          <div className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 mb-6 max-w-full"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', backdropFilter: 'blur(12px)', boxShadow: '0 2px 12px rgba(0,0,0,0.2)' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
              <path d="M7 1L4.5 5.5H1L4.5 8.5 3 13 7 10.5 11 13 9.5 8.5 13 5.5H9.5z" fill="currentColor" opacity="0.4" style={{ color: 'var(--fg)' }} />
            </svg>
            <span className="text-[13px] sm:text-[14px]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, whiteSpace: 'pre', color: 'var(--fg)' }}>
              Build me{' '}
              <span style={{ color: PROMPT_COLORS[idx], transition: 'color 0.4s ease' }}>{text}</span>
              <span className="inline-block w-[2px] h-4 ml-0.5 align-middle"
                style={{ background: PROMPT_COLORS[idx], opacity: 0.8, animation: 'pulse-dot 0.9s ease-in-out infinite', transition: 'background 0.4s ease' }} />
            </span>
          </div>
        </div>

        {/* Subtext */}
        <p className="text-[clamp(0.9rem,1.6vw,1.05rem)] max-w-lg mx-auto leading-relaxed animate-fade-up delay-400"
          style={{ color: 'var(--fg-faint)', animationFillMode: 'both' }}>
          Four specialized AI agents working in harmony. Describe what you want,
          get production-ready apps in seconds. Then fine-tune with drag-and-drop precision.
        </p>

        {/* CTAs — wrapped with MagneticButton */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 mb-6 animate-fade-up delay-500"
          style={{ animationFillMode: 'both' }}>
          <MagneticButton strength={0.3}>
            <a href="#" className="w-full sm:w-auto flex items-center justify-center gap-2.5 font-bold text-[14px] px-7 py-3.5 rounded-full btn-press"
              style={{ background: 'var(--fg)', color: 'var(--bg)' }}>
              Start Building Free
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M8 4.5L10.5 7 8 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </MagneticButton>
          <MagneticButton strength={0.25}>
            <a href="#" className="w-full sm:w-auto flex items-center justify-center gap-3 font-semibold text-[14px] px-7 py-3.5 rounded-full btn-press"
              style={{ border: '1px solid var(--border-strong)', background: 'var(--bg-card)', color: 'var(--fg)' }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--fg)' }}>
                <svg width="9" height="11" viewBox="0 0 9 11" fill="none">
                  <path d="M2 1.5l6 4-6 4V1.5z" fill="var(--bg)" />
                </svg>
              </div>
              Watch Demo
            </a>
          </MagneticButton>
        </div>

        {/* Social proof */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12 sm:mb-14 animate-fade-up delay-600"
          style={{ animationFillMode: 'both' }}>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[
                { initials: 'JD', color: '#6366f1' },
                { initials: 'MK', color: '#f59e0b' },
                { initials: 'AL', color: '#10b981' },
                { initials: 'RB', color: '#ef4444' },
                { initials: 'SC', color: '#8b5cf6' },
              ].map((a, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-white text-[10px] font-bold"
                  style={{ background: a.color, zIndex: 5 - i, borderColor: 'var(--bg)', boxShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
                  {a.initials}
                </div>
              ))}
            </div>
            <span className="text-[13px] font-bold" style={{ color: 'var(--fg)' }}>12,000+ builders</span>
          </div>
          <div className="w-px h-5 hidden sm:block" style={{ background: 'var(--border-strong)' }} />
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 15 15" fill="#f59e0b">
                  <path d="M7.5 1l1.7 4.9H14L9.8 8.6l1.6 5L7.5 11l-3.9 2.6 1.6-5L1 5.9h4.8z" />
                </svg>
              ))}
            </div>
            <span className="text-[13px] font-bold" style={{ color: 'var(--fg)' }}>4.9</span>
            <span className="text-[12px]" style={{ color: 'var(--fg-placeholder)' }}>rating</span>
          </div>
        </div>

        {/* 3D Dashboard */}
        <div ref={cardRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
          className="animate-scale-in delay-700" style={{ animationFillMode: 'both', perspective: '1200px' }}>
          <div className="relative rounded-2xl overflow-hidden"
            style={{
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
              transition: tiltX === 0 ? 'transform 0.7s cubic-bezier(0.22,1,0.36,1)' : 'transform 0.08s ease',
              transformStyle: 'preserve-3d',
              boxShadow: '0 32px 80px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.2)',
            }}>

            {/* Chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-[11px] max-w-[220px] w-full justify-center"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--fg-placeholder)' }}>
                  <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
                  fusionlabs.ai/workspace
                </div>
              </div>
              <div className="w-16" />
            </div>

            <div className="flex" style={{ minHeight: '260px' }}>
              {/* Sidebar */}
              <div className="hidden sm:flex w-40 lg:w-44 border-r p-4 flex-col gap-2 flex-shrink-0"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
                <div className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--fg-placeholder)' }}>Workspace</div>
                {['Dashboard', 'Projects', 'Deploy', 'Analytics'].map((item, i) => (
                  <div key={item} className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] font-medium transition-all duration-200"
                    style={i === 0 ? { background: 'var(--fg)', color: 'var(--bg)' } : { color: 'var(--fg-faint)' }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: i === 0 ? 'var(--bg)' : 'var(--border-strong)' }} />
                    {item}
                  </div>
                ))}
                <div className="mt-auto">
                  <div className="rounded-xl p-3" style={{ background: 'var(--fg)', color: 'var(--bg)' }}>
                    <div className="text-[10px] font-bold mb-1">AI Working</div>
                    <div className="text-[10px] opacity-50">4 models active</div>
                    <div className="mt-2 flex gap-1">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex-1 h-1 rounded-full opacity-30" style={{ background: 'var(--bg)', animation: `pulse-dot ${0.8 + i * 0.25}s ease-in-out infinite ${i * 120}ms` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Main */}
              <div className="flex-1 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-bold text-[14px] sm:text-[15px]" style={{ color: 'var(--fg)' }}>My Projects</div>
                    <div className="text-[11px] mt-0.5" style={{ color: 'var(--fg-placeholder)' }}>3 active · 12 deployed</div>
                  </div>
                  <div className="text-[11px] font-bold px-3 py-1.5 rounded-lg" style={{ background: 'var(--fg)', color: 'var(--bg)' }}>+ New</div>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { name: 'E-commerce', status: 'Live',     color: '#22c55e', from: 'rgba(34,197,94,0.12)',  to: 'rgba(34,197,94,0.04)' },
                    { name: 'Portfolio',  status: 'Building', color: '#f59e0b', from: 'rgba(245,158,11,0.12)', to: 'rgba(245,158,11,0.04)' },
                    { name: 'SaaS App',   status: 'Live',     color: '#22c55e', from: 'rgba(99,102,241,0.12)', to: 'rgba(99,102,241,0.04)' },
                  ].map((p) => (
                    <div key={p.name} className="rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5"
                      style={{ border: '1px solid var(--border)' }}>
                      <div className="h-16 sm:h-20" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }} />
                      <div className="p-2 sm:p-2.5" style={{ background: 'var(--bg-card)' }}>
                        <div className="text-[10px] sm:text-[11px] font-semibold" style={{ color: 'var(--fg)' }}>{p.name}</div>
                        <div className="flex items-center gap-1 mt-1">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
                          <span className="text-[9px] sm:text-[10px]" style={{ color: 'var(--fg-faint)' }}>{p.status}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute bottom-4 right-4 rounded-xl px-3 py-2 flex items-center gap-2 animate-float"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
              <div className="w-6 h-6 rounded-full bg-[#22c55e] flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="text-[11px] font-bold" style={{ color: 'var(--fg)' }}>Deployed!</div>
                <div className="text-[10px]" style={{ color: 'var(--fg-faint)' }}>2.4s · Global CDN</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
