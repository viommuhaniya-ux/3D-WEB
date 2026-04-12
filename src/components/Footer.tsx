import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const COLS = [
  { heading: 'Product',   links: [{ label: 'Features', badge: null }, { label: 'Pricing', badge: null }, { label: 'Changelog', badge: 'New' }, { label: 'Roadmap', badge: null }, { label: 'API', badge: null }] },
  { heading: 'Resources', links: [{ label: 'Documentation', badge: null }, { label: 'Guides', badge: null }, { label: 'Examples', badge: null }, { label: 'Templates', badge: null }, { label: 'Blog', badge: null }] },
  { heading: 'Company',   links: [{ label: 'About', badge: null }, { label: 'Careers', badge: 'Hiring' }, { label: 'Press', badge: null }, { label: 'Contact', badge: null }] },
  { heading: 'Legal',     links: [{ label: 'Privacy', badge: null }, { label: 'Terms', badge: null }, { label: 'Security', badge: null }, { label: 'Cookies', badge: null }] },
];

const SOCIALS = [
  { name: 'Twitter',  href: '#', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.632 5.905-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
  { name: 'GitHub',   href: '#', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg> },
  { name: 'Discord',  href: '#', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" /></svg> },
  { name: 'LinkedIn', href: '#', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
];

const STATS = [
  { value: '12K+', label: 'Builders' },
  { value: '94K+', label: 'Apps shipped' },
  { value: '18s',  label: 'Avg build' },
  { value: '4.9★', label: 'Rating' },
];

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  return sent ? (
    <div className="flex items-center gap-3 rounded-2xl px-4 py-3" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)' }}>
      <div className="w-6 h-6 rounded-full bg-[#22c55e] flex items-center justify-center flex-shrink-0">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <p className="text-[13px] font-semibold text-[#22c55e]">You're on the list!</p>
    </div>
  ) : (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-0 rounded-2xl overflow-hidden transition-all duration-200"
        style={{ boxShadow: focused ? '0 0 0 2px rgba(255,255,255,0.25), 0 4px 16px rgba(0,0,0,0.3)' : '0 1px 4px rgba(0,0,0,0.2)' }}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          placeholder="your@email.com"
          className="flex-1 min-w-0 border-r-0 rounded-l-2xl px-3 sm:px-4 py-2.5 text-[13px] focus:outline-none transition-colors duration-200"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRight: 'none', color: 'rgba(255,255,255,0.8)' }} />
        <button type="submit"
          className="text-[12px] sm:text-[13px] font-bold px-3 sm:px-5 py-2.5 rounded-r-2xl transition-all duration-200 flex-shrink-0 flex items-center gap-1.5 whitespace-nowrap"
          style={{ background: 'rgba(255,255,255,0.9)', color: '#09090b' }}>
          Subscribe
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6h7M7 3.5L9.5 6 7 8.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <p className="text-[11px] text-[#a1a1aa] mt-2 pl-1">No spam, ever. Unsubscribe anytime.</p>
    </form>
  );
}

// ── Cursor-reveal watermark ───────────────────────────────────────────────────
function SynthWatermark() {
  const baseRef  = useRef<HTMLDivElement>(null);  // always-visible dim layer
  const glowRef  = useRef<HTMLDivElement>(null);  // masked bright layer
  const rafRef   = useRef<number>(0);

  const isMobile = useRef(false);

  useEffect(() => {
    // Detect touch/mobile — disable effect there
    isMobile.current = window.matchMedia('(pointer: coarse)').matches;
    if (isMobile.current) return;

    const footer = baseRef.current?.closest('footer') as HTMLElement | null;
    if (!footer) return;

    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const el = glowRef.current;
        if (!el) return;
        // Use the glow element's own bounding rect so coordinates
        // are always relative to the actual rendered text position
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.webkitMaskImage =
          `radial-gradient(circle at ${x}px ${y}px, white 0px, white 120px, transparent 280px)`;
        (el.style as any).maskImage =
          `radial-gradient(circle at ${x}px ${y}px, white 0px, white 120px, transparent 280px)`;
      });
    };

    const onLeave = () => {
      const el = glowRef.current;
      if (!el) return;
      el.style.webkitMaskImage = 'radial-gradient(circle at -9999px -9999px, white 0px, transparent 1px)';
      (el.style as any).maskImage = 'radial-gradient(circle at -9999px -9999px, white 0px, transparent 1px)';
    };

    footer.addEventListener('mousemove', onMove, { passive: true });
    footer.addEventListener('mouseleave', onLeave);

    // GSAP parallax — watermark rises as footer scrolls into view
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let gsapCtx: gsap.Context | undefined;
    if (!prefersReduced && baseRef.current) {
      gsapCtx = gsap.context(() => {
        gsap.fromTo([baseRef.current, glowRef.current],
          { y: 60 },
          {
            y: -30,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }, footer as HTMLElement);
    }

    return () => {
      footer.removeEventListener('mousemove', onMove);
      footer.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafRef.current);
      gsapCtx?.revert();
    };
  }, []);

  const sharedStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%) translateY(18%)',
    fontSize: 'clamp(5rem,18vw,18rem)',
    fontFamily: 'Inter, sans-serif',
    fontWeight: 900,
    letterSpacing: '-0.05em',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    color: 'white',
    userSelect: 'none',
    pointerEvents: 'none',
  };

  return (
    <>
      {/* Base layer — always dim */}
      <div ref={baseRef} style={{ ...sharedStyle, opacity: 0.028 }}>
        SYNTH
      </div>

      {/* Glow layer — same text, brighter, masked to cursor area */}
      <div
        ref={glowRef}
        style={{
          ...sharedStyle,
          opacity: 0.55,
          // Start fully hidden (mask points off-screen)
          WebkitMaskImage: 'radial-gradient(circle at -9999px -9999px, white 0px, transparent 1px)',
          maskImage:        'radial-gradient(circle at -9999px -9999px, white 0px, transparent 1px)',
          // Smooth the mask transition slightly for a silky feel
          transition: 'opacity 0.3s ease',
        }}
      >
        SYNTH
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function Footer() {
  const [inView, setInView] = useState(false);
  const ref = (el: HTMLElement | null) => {
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold: 0.05 });
    obs.observe(el);
  };

  return (
    <footer ref={ref} className="relative overflow-hidden" style={{ background: 'var(--footer-bg)' }}>
      {/* Ambient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[200px] sm:h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(255,255,255,0.04) 0%, transparent 70%)' }} />
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      {/* Interactive watermark — with GSAP parallax */}
      <SynthWatermark />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">

        {/* ── Newsletter band ── */}
        <div className="border-b border-white/[0.07] py-10 sm:py-14 lg:py-16"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.8s ease, transform 0.8s cubic-bezier(.22,1,.36,1)' }}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7 lg:gap-10">
            <div className="max-w-lg">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" style={{ animation: 'pulse-ring 1.8s ease-out infinite' }} />
                  <span className="relative w-2 h-2 rounded-full bg-[#22c55e]" />
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-white/30">Stay in the loop</span>
              </div>
              <h3 className="font-black tracking-[-0.03em] text-white leading-[1.05] mb-2 sm:mb-3"
                style={{ fontSize: 'clamp(1.6rem,3.5vw,2.8rem)' }}>
                Get early access &amp;<br />
                <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 300 }}>weekly AI updates</span>
              </h3>
              <p className="text-[13px] sm:text-[14px] text-white/40 leading-relaxed">New agent capabilities, builder stories, and product drops — delivered weekly.</p>
            </div>
            <div className="w-full lg:w-auto lg:min-w-[340px]">
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div className="border-b border-white/[0.07] py-7 sm:py-10"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.7s ease 0.15s, transform 0.7s cubic-bezier(.22,1,.36,1) 0.15s' }}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((s, i) => (
              <div key={s.label} className="text-center group cursor-default"
                style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)', transition: `opacity 0.6s ease ${0.2 + i * 0.08}s, transform 0.6s cubic-bezier(.22,1,.36,1) ${0.2 + i * 0.08}s` }}>
                <p className="font-black tracking-tight text-white transition-all duration-300 group-hover:scale-110 group-hover:text-white inline-block" style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontVariantNumeric: 'tabular-nums' }}>{s.value}</p>
                <p className="text-[11px] sm:text-[12px] text-white/30 font-medium mt-0.5 group-hover:text-white/50 transition-colors duration-300">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Links grid ── */}
        <div className="py-10 sm:py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
            {/* Brand */}
            <div className="lg:w-60 flex-shrink-0"
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 0.3s, transform 0.7s cubic-bezier(.22,1,.36,1) 0.3s' }}>
              <a href="#" className="flex items-center gap-2.5 mb-4 sm:mb-5 group">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle cx="6" cy="6" r="2.5" fill="white" /><circle cx="18" cy="6" r="2.5" fill="white" /><circle cx="12" cy="18" r="2.5" fill="white" />
                    <line x1="6" y1="6" x2="18" y2="6" stroke="white" strokeWidth="1.2" /><line x1="6" y1="6" x2="12" y2="18" stroke="white" strokeWidth="1.2" /><line x1="18" y1="6" x2="12" y2="18" stroke="white" strokeWidth="1.2" />
                  </svg>
                </div>
                <span className="text-[17px] sm:text-[18px] font-black text-white tracking-tight">Synth</span>
              </a>
              <p className="text-[12px] sm:text-[13px] text-white/40 leading-relaxed mb-5 sm:mb-6">
                Build anything with collective AI. Four specialized agents, one shared vision.
              </p>
              <div className="flex items-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
                {SOCIALS.map((s) => (
                  <a key={s.name} href={s.href} title={s.name}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200 active:scale-95">
                    {s.icon}
                  </a>
                ))}
              </div>
              <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-full px-3 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
                  <span className="relative w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                </span>
                <span className="text-[10px] sm:text-[11px] text-white/40 font-medium">All systems operational</span>
              </div>
            </div>

            {/* Columns */}
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              {COLS.map((col, ci) => (
                <div key={col.heading}
                  style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: `opacity 0.6s ease ${0.35 + ci * 0.07}s, transform 0.6s cubic-bezier(.22,1,.36,1) ${0.35 + ci * 0.07}s` }}>
                  <h4 className="text-[10px] sm:text-[10.5px] font-bold text-white/25 mb-3 sm:mb-4 tracking-[0.14em] uppercase">{col.heading}</h4>
                  <ul className="space-y-2 sm:space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label} className="flex items-center gap-2">
                        <a href="#" className="text-[12px] sm:text-[13px] text-white/50 hover:text-white transition-colors duration-150 link-underline">{link.label}</a>
                        {link.badge === 'Hiring' && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.25)' }}>Hiring</span>}
                        {link.badge === 'New' && <span className="bg-white/10 text-white/60 text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-white/10">New</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/[0.07] py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.6s ease 0.6s' }}>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
            <p className="text-[11px] sm:text-[12px] text-white/20">© 2025 Synth AI, Inc.</p>
            <div className="w-px h-3 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-3">
              {['Privacy', 'Terms', 'Cookies'].map((item) => (
                <a key={item} href="#" className="text-[11px] sm:text-[12px] text-white/20 hover:text-white/50 transition-colors duration-150">{item}</a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] sm:text-[12px] text-white/20">Built with</span>
            <div className="flex items-center gap-1.5">
              {['React', 'Vite', 'Tailwind'].map((tech) => (
                <span key={tech} className="text-[10px] sm:text-[11px] font-semibold text-white/30 bg-white/[0.05] border border-white/[0.07] px-2 py-0.5 rounded-full hover:text-white/60 hover:bg-white/10 hover:border-white/15 transition-all duration-200 cursor-default">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
