import { useState, useRef, useCallback } from 'react';

const TESTIMONIALS = [
  { initials: 'JD', name: 'James Doe',     role: 'Indie hacker',              quote: 'I built and shipped a complete SaaS landing page in 22 minutes. What used to take me 3 days is now a lunch break.' },
  { initials: 'PN', name: 'Priya Nair',    role: 'Product designer at Vercel', quote: 'The agents actually understand design. The output isn\'t just functional — it\'s genuinely beautiful. I barely had to touch anything.' },
  { initials: 'TE', name: 'Tom Eriksson',  role: 'Frontend engineer',          quote: 'The drag-and-drop editor is what seals it. Full AI generation plus real manual control. No other tool comes close.' },
  { initials: 'SA', name: 'Sofia Andrade', role: 'Creative director',          quote: 'Our agency uses Synth for every client prototype now. Clients are blown away when we show them a live site after a 20-minute meeting.' },
  { initials: 'DP', name: 'Dev Patel',     role: 'Full-stack developer',       quote: 'The code output is actually clean. I can take it, put it in my own repo, and it just works. That\'s genuinely rare.' },
  { initials: 'LK', name: 'Laura Kim',     role: 'Startup founder',            quote: 'Synth replaced three tools for us. No more Figma → handoff → code cycles. Just prompt, refine, ship.' },
];

interface GlassState {
  x: number;
  y: number;
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  active: boolean;
}

function GlassCard({
  t,
  index,
  cardsInView,
}: {
  t: typeof TESTIMONIALS[0];
  index: number;
  cardsInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [state, setState] = useState<GlassState>({
    x: 0, y: 0, rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false,
  });

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const rotateX = ((y - cy) / cy) * -10;
      const rotateY = ((x - cx) / cx) * 10;
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;

      setState({ x, y, rotateX, rotateY, glareX, glareY, active: true });
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setState((prev) => ({ ...prev, rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false }));
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative rounded-2xl overflow-hidden cursor-default"
      style={{
        opacity: cardsInView ? 1 : 0,
        transform: cardsInView
          ? `perspective(800px) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) translateY(0) scale(${state.active ? 1.02 : 1})`
          : 'translateY(32px) scale(0.96)',
        transition: state.active
          ? 'opacity 0.7s ease, box-shadow 0.3s ease, border-color 0.3s ease'
          : `opacity 0.7s cubic-bezier(.22,1,.36,1) ${index * 75}ms, transform 0.6s cubic-bezier(.22,1,.36,1), box-shadow 0.4s ease, border-color 0.3s ease`,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        background: '#18181b',
        border: `1px solid ${state.active ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: state.active
          ? '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)'
          : '0 2px 16px rgba(0,0,0,0.2)',
      }}
    >
      {/* ── Glass glare layer ── */}
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          background: state.active
            ? `radial-gradient(circle at ${state.glareX}% ${state.glareY}%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 35%, transparent 65%)`
            : 'transparent',
          transition: state.active ? 'none' : 'background 0.5s ease',
          zIndex: 2,
        }}
      />

      {/* ── Edge shimmer (top-left corner reflection) ── */}
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 40%)',
          opacity: state.active ? 1 : 0.4,
          transition: 'opacity 0.4s ease',
          zIndex: 1,
        }}
      />

      {/* ── Subtle inner border glow ── */}
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          boxShadow: state.active
            ? 'inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(255,255,255,0.04)'
            : 'inset 0 1px 0 rgba(255,255,255,0.06)',
          transition: 'box-shadow 0.4s ease',
          zIndex: 3,
        }}
      />

      {/* ── Content ── */}
      <div className="relative p-5 sm:p-6" style={{ zIndex: 4 }}>
        {/* Stars */}
        <div className="flex gap-0.5 mb-3 sm:mb-4">
          {[...Array(5)].map((_, j) => (
            <svg key={j} width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b"
              style={{
                filter: state.active ? 'drop-shadow(0 0 3px rgba(245,158,11,0.5))' : 'none',
                transition: 'filter 0.3s ease',
              }}>
              <path d="M6 1l1.3 3.8H11L8.1 6.9l1.2 3.8L6 8.8l-3.3 1.9 1.2-3.8L1 4.8h3.7z" />
            </svg>
          ))}
        </div>

        {/* Quote */}
        <blockquote
          className="text-[13px] sm:text-[13.5px] leading-relaxed mb-4 sm:mb-5"
          style={{
            color: state.active ? 'rgba(255,255,255,0.62)' : 'rgba(255,255,255,0.38)',
            transition: 'color 0.35s ease',
          }}
        >
          &ldquo;{t.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: state.active ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.07)',
              border: `1px solid ${state.active ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)'}`,
              transition: 'background 0.35s ease, border-color 0.35s ease',
            }}
          >
            <span className="text-[10px] sm:text-[11px] font-bold" style={{ color: state.active ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.45)', transition: 'color 0.35s ease' }}>
              {t.initials}
            </span>
          </div>
          <div>
            <p
              className="text-[12px] sm:text-[13px] font-bold"
              style={{ color: state.active ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.65)', transition: 'color 0.35s ease' }}
            >
              {t.name}
            </p>
            <p className="text-[10px] sm:text-[11px] text-white/25">{t.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const [headerInView, setHeaderInView] = useState(false);
  const [cardsInView, setCardsInView] = useState(false);

  const headerRef = (el: HTMLDivElement | null) => {
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setHeaderInView(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
  };
  const cardsRef = (el: HTMLDivElement | null) => {
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setCardsInView(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    obs.observe(el);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 bg-[#111113] relative overflow-hidden">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.025) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 right-1/4 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-10 sm:mb-14"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(.22,1,.36,1)',
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-4 sm:mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-white/25">Testimonials</span>
          </div>
          <h2 className="font-black tracking-[-0.03em] leading-[1.0]" style={{ fontSize: 'clamp(2.2rem,6vw,4rem)' }}>
            <span className="text-white">Loved by builders</span>
            <br />
            <span className="text-white/20">worldwide.</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4 sm:mt-5">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 15 15" fill="#f59e0b"
                  style={{
                    transform: headerInView ? 'scale(1) rotate(0deg)' : 'scale(0) rotate(-20deg)',
                    transition: `transform 0.5s cubic-bezier(.22,1,.36,1) ${300 + i * 55}ms`,
                  }}>
                  <path d="M7.5 1l1.7 4.9H14L9.8 8.6l1.6 5L7.5 11l-3.9 2.6 1.6-5L1 5.9h4.8z" />
                </svg>
              ))}
            </div>
            <span className="text-[13px] sm:text-[14px] font-bold text-white/70">4.9/5</span>
            <span className="text-[12px] sm:text-[13px] text-white/25">from 2,000+ reviews</span>
          </div>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
          style={{ perspective: '1200px' }}
        >
          {TESTIMONIALS.map((t, i) => (
            <GlassCard key={t.name} t={t} index={i} cardsInView={cardsInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
