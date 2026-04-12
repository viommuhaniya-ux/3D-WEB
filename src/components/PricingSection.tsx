import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from './ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const PLANS = [
  { name:'Starter', price:'Free', period:'', description:'Perfect for exploring and personal projects.', features:['5 AI builds per month','All 4 agents included','Visual editor','Synth subdomain','Community support'], cta:'Get started free', highlight:false },
  { name:'Pro', price:'$29', period:'/mo', description:'For creators and freelancers shipping real products.', features:['Unlimited AI builds','All 4 agents + priority','Advanced visual editor','Custom domains (3)','Code export','Email support'], cta:'Start Pro trial', highlight:true },
  { name:'Team', price:'$89', period:'/mo', description:'For agencies and teams building at scale.', features:['Unlimited everything','Team collaboration','White-label exports','Unlimited domains','Priority support','Custom agent training'], cta:'Contact sales', highlight:false },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.pricing-card').forEach((el, i) => {
        gsap.fromTo(el,
          { rotateX: 8, rotateY: i === 0 ? 5 : i === 2 ? -5 : 0, y: 40  },
          {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 50%',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="pricing" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6" style={{ background:'var(--bg)' }}>
      <div className="max-w-5xl mx-auto">
        <ScrollReveal className="text-center mb-10 sm:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4 sm:mb-5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background:'var(--fg)' }} />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color:'var(--fg-placeholder)' }}>Simple pricing</span>
          </div>
          <h2 className="font-black tracking-[-0.03em] leading-[1.0]" style={{ fontSize:'clamp(2.4rem,6vw,4rem)', color:'var(--fg)' }}>
            Start free,<br /><span style={{ color:'var(--fg-faint)' }}>scale when ready.</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {PLANS.map((plan,i) => (
            <ScrollReveal key={plan.name} delay={i*100} direction="scale">
              <div className="relative rounded-2xl p-5 sm:p-7 flex flex-col h-full transition-all duration-300 pricing-card"
                style={plan.highlight
                  ? { background:'var(--fg)', color:'var(--bg)', boxShadow:'0 16px 60px rgba(0,0,0,0.2)' }
                  : { background:'var(--bg-card)', border:'1px solid var(--border)', color:'var(--fg)' }}>
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-black tracking-widest uppercase px-3 sm:px-4 py-1 rounded-full shadow-sm whitespace-nowrap"
                    style={{ background:'var(--bg-card)', color:'var(--fg)', border:'1px solid var(--border)' }}>
                    Most popular
                  </div>
                )}
                <div className="mb-5 sm:mb-6">
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase mb-2" style={{ opacity:0.5 }}>{plan.name}</p>
                  <div className="flex items-baseline gap-0.5 mb-2">
                    <span className="font-black tracking-tight" style={{ fontSize:'clamp(1.8rem,4vw,2.4rem)' }}>{plan.price}</span>
                    {plan.period && <span className="text-[14px] sm:text-[15px]" style={{ opacity:0.5 }}>{plan.period}</span>}
                  </div>
                  <p className="text-[13px] sm:text-[13.5px] leading-relaxed" style={{ opacity:0.6 }}>{plan.description}</p>
                </div>
                <div className="flex flex-col gap-2.5 sm:gap-3 mb-6 sm:mb-8 flex-1">
                  {plan.features.map(feat => (
                    <div key={feat} className="flex items-center gap-2.5">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                        <path d="M4.5 7l2 2 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[12.5px] sm:text-[13.5px]" style={{ opacity:0.8 }}>{feat}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full py-3 rounded-full text-[13px] sm:text-[14px] font-bold transition-all duration-200 btn-press"
                  style={plan.highlight
                    ? { background:'var(--bg)', color:'var(--fg)' }
                    : { background:'var(--fg)', color:'var(--bg)' }}>
                  {plan.cta}
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-6 sm:mt-8">
          <p className="text-[12px] sm:text-[13px] px-4" style={{ color:'var(--fg-placeholder)' }}>
            All plans include SSL, global CDN, and 99.9% uptime SLA. No credit card required for free plan.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
