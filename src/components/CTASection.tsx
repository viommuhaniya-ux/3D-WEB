import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const ref = (el: HTMLDivElement | null) => {
    if (!el) return;
    cardRef.current = el;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold: 0.2 });
    obs.observe(el);
  };

  // GSAP zoom-in parallax on CTA card
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const card = sectionRef.current?.querySelector('.cta-card') as HTMLElement;
      if (card) {
        gsap.fromTo(card,
          { scale: 0.92, y: 60 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 30%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6" style={{ background:'var(--bg)' }}>
      <div className="max-w-3xl mx-auto">
        <div ref={ref}
          className="relative rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:p-12 text-center overflow-hidden cta-card"
          onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
          style={{
            background:'var(--bg-card)', border:'1px solid var(--border)',
            opacity:inView?1:0, transform:inView?'translateY(0) scale(1)':'translateY(36px) scale(0.97)',
            transition:'opacity 0.9s cubic-bezier(.22,1,.36,1), transform 0.9s cubic-bezier(.22,1,.36,1), box-shadow 0.4s ease',
            boxShadow: hovered ? 'var(--card-shadow-hover)' : 'var(--card-shadow)',
          }}>
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl mb-5 sm:mb-6 relative"
              style={{ background:'var(--fg)', boxShadow:'0 4px 20px rgba(0,0,0,0.2)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="6" cy="6" r="2.5" fill="var(--bg)" />
                <circle cx="18" cy="6" r="2.5" fill="var(--bg)" />
                <circle cx="12" cy="18" r="2.5" fill="var(--bg)" />
                <line x1="6" y1="6" x2="18" y2="6" stroke="var(--bg)" strokeWidth="1.2" />
                <line x1="6" y1="6" x2="12" y2="18" stroke="var(--bg)" strokeWidth="1.2" />
                <line x1="18" y1="6" x2="12" y2="18" stroke="var(--bg)" strokeWidth="1.2" />
              </svg>
              <div className="absolute -inset-2 rounded-3xl animate-spin-slow" style={{ border:'1px solid var(--border-strong)' }} />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-3 sm:px-4 py-1.5 mb-5 sm:mb-6"
              style={{ border:'1px solid var(--border)' }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background:'var(--fg)' }} />
              <span className="text-[12px] sm:text-[13px] font-bold" style={{ color:'var(--fg)' }}>Start building for free</span>
            </div>
            <h2 className="font-black tracking-[-0.03em] leading-[1.05] mb-2" style={{ fontSize:'clamp(1.8rem,5vw,3.5rem)', color:'var(--fg)' }}>Ready to build</h2>
            <h2 className="leading-[1.1] mb-5 sm:mb-6 italic font-light" style={{ fontSize:'clamp(1.6rem,4.5vw,3.2rem)', fontFamily:"'Playfair Display', serif", color:'var(--fg-faint)' }}>
              something amazing?
            </h2>
            <p className="text-[14px] sm:text-[15px] max-w-md mx-auto leading-relaxed mb-7 sm:mb-8" style={{ color:'var(--fg-faint)' }}>
              Join 12,000+ creators, developers, and teams building the future with collective AI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4 sm:mb-5">
              <MagneticButton strength={0.3}>
                <a href="#" className="w-full sm:w-auto flex items-center justify-center gap-2 font-bold text-[14px] px-7 sm:px-8 py-3.5 sm:py-4 rounded-full btn-press"
                  style={{ background:'var(--fg)', color:'var(--bg)', boxShadow:'0 4px 16px rgba(0,0,0,0.15)' }}>
                  Get Started — It's Free
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4.5L10.5 7 8 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </MagneticButton>
              <a href="#" className="w-full sm:w-auto flex items-center justify-center gap-2 font-semibold text-[14px] px-7 sm:px-8 py-3.5 sm:py-4 rounded-full btn-press"
                style={{ border:'1px solid var(--border)', color:'var(--fg)', background:'var(--bg-subtle)' }}>
                Schedule a Demo
              </a>
            </div>
            <p className="text-[11px] sm:text-[12px]" style={{ color:'var(--fg-placeholder)' }}>No credit card required · Cancel anytime</p>
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6" style={{ borderTop:'1px solid var(--border-faint)' }}>
              {[{value:'12K+',label:'Builders'},{value:'94K+',label:'Apps shipped'},{value:'18s',label:'Avg build'},{value:'4.9★',label:'Rating'}].map(s => (
                <div key={s.label} className="text-center">
                  <p className="font-black tracking-tight" style={{ fontSize:'clamp(1.4rem,3vw,1.6rem)', color:'var(--fg)' }}>{s.value}</p>
                  <p className="text-[10px] sm:text-[11px] font-medium mt-0.5" style={{ color:'var(--fg-placeholder)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
