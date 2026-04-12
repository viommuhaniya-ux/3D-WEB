import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from './ui/sparkles';
import { useTheme } from '../context/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value:12000, suffix:'+', label:'Active Builders',  sub:'And growing daily',      decimals:0 },
  { value:0.2,   suffix:'s', label:'Avg Build Time',   sub:'From prompt to live',    decimals:1 },
  { value:99.7,  suffix:'%', label:'Uptime SLA',       sub:'Enterprise reliability', decimals:1 },
  { value:4,     suffix:'',  label:'AI Agents',         sub:'Working in harmony',     decimals:0 },
];

function Counter({ value, decimals, started }: { value:number; decimals:number; started:boolean }) {
  const [count, setCount] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    if (!started) return;
    const start = performance.now(), dur = 1800;
    const tick = (now: number) => {
      const t = Math.min((now-start)/dur,1);
      setCount(parseFloat(((1-Math.pow(1-t,4))*value).toFixed(decimals)));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [started, value, decimals]);
  return <>{count.toFixed(decimals)}</>;
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } }, { threshold: 0.2 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  // GSAP staggered parallax for stat items
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat-item').forEach((el, i) => {
        gsap.fromTo(el,
          { y: 30 + i * 8 },
          {
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Background Sparkles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <Sparkles
          density={800}
          speed={0.5}
          size={1.2}
          className="w-full h-full"
          color={resolvedTheme === 'dark' ? '#ffffff' : '#000000'}
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {STATS.map((stat,i) => (
            <div key={stat.label} className="text-center stat-item"
              style={{ opacity:started?1:0, transform:started?'translateY(0)':'translateY(28px)', transition:`opacity 0.8s cubic-bezier(.22,1,.36,1) ${i*100}ms, transform 0.8s cubic-bezier(.22,1,.36,1) ${i*100}ms` }}>
              <div className="tracking-tight leading-none font-black" style={{ fontSize:'clamp(2.2rem,5vw,4rem)', color:'var(--fg)', fontVariantNumeric:'tabular-nums' }}>
                <Counter value={stat.value} decimals={stat.decimals} started={started} />{stat.suffix}
              </div>
              <div className="mt-2 text-[13px] sm:text-[14px] font-bold" style={{ color:'var(--fg)' }}>{stat.label}</div>
              <div className="mt-0.5 text-[11px] sm:text-[12px]" style={{ color:'var(--fg-placeholder)' }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
