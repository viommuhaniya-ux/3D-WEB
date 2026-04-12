import { useState, useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({ x: ((e.clientY - r.top - r.height / 2) / r.height) * 5, y: -((e.clientX - r.left - r.width / 2) / r.width) * 5 })
  }
  const onLeave = () => setTilt({ x: 0, y: 0 })
  return (
    <div onMouseMove={onMove} onMouseLeave={onLeave} className={className}
      style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transition: tilt.x === 0 ? 'transform 0.6s cubic-bezier(0.22,1,0.36,1)' : 'transform 0.07s ease', transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  )
}

function useTypewriter(text: string, started: boolean, speed = 28) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    if (!started) return
    let i = 0; setShown('')
    const iv = setInterval(() => { i++; setShown(text.slice(0, i)); if (i >= text.length) clearInterval(iv) }, speed)
    return () => clearInterval(iv)
  }, [started, text, speed])
  return shown
}

function DescribeVisual({ started }: { started: boolean }) {
  const typed = useTypewriter('Build me a modern SaaS landing page with dark mode, pricing tables, and testimonials', started, 22)
  return (
    <div className="rounded-2xl overflow-hidden border border-[#1c1c20]" style={{ background: 'linear-gradient(160deg,#111114 0%,#0a0a0d 100%)' }}>
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-white/[0.05]">
        <div className="flex gap-1.5">
          {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ background: c, opacity: 0.7 }} />)}
        </div>
        <div className="flex-1 mx-2 sm:mx-3 h-4 sm:h-5 rounded-md bg-white/[0.04] border border-white/[0.06] flex items-center px-2 sm:px-2.5 gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" style={{ opacity: started ? 1 : 0.3, transition: 'opacity 0.5s' }} />
          <span className="text-[9px] sm:text-[10px] text-white/20">synth.ai/new</span>
        </div>
      </div>
      <div className="p-3 sm:p-5">
        <p className="text-[9px] sm:text-[10px] font-semibold tracking-widest uppercase text-white/20 mb-2 sm:mb-3">Your Prompt</p>
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 sm:px-4 py-3 sm:py-4 mb-3 sm:mb-4 min-h-[60px] sm:min-h-[76px]">
          <p className="text-[11px] sm:text-[13px] text-white/55 leading-relaxed">
            {typed}
            {started && typed.length < 84 && <span className="inline-block w-[2px] h-[12px] sm:h-[13px] bg-white/40 ml-0.5 align-middle" style={{ animation: 'pulse-dot 0.9s ease-in-out infinite' }} />}
          </p>
        </div>
        <p className="text-[9px] sm:text-[10px] text-white/[0.18] uppercase tracking-widest mb-2">Quick starts</p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {['E-commerce', 'Portfolio', 'Mobile app', 'Dashboard'].map((s, i) => (
            <span key={s} className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-white/[0.07] text-[10px] sm:text-[11px] text-white/30"
              style={{ background: 'rgba(255,255,255,0.018)', opacity: started ? 1 : 0, transform: started ? 'translateY(0)' : 'translateY(6px)', transition: `opacity 0.4s ease ${0.5 + i * 0.07}s, transform 0.4s ease ${0.5 + i * 0.07}s` }}>
              {s}
            </span>
          ))}
        </div>
        <div className="mt-3 sm:mt-4 flex justify-end">
          <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/[0.07] border border-white/[0.09] text-[11px] sm:text-[12px] font-semibold text-white/50"
            style={{ opacity: started ? 1 : 0, transition: 'opacity 0.4s ease 0.7s' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M7 3l3 3-3 3" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" /></svg>
            Generate
          </div>
        </div>
      </div>
    </div>
  )
}

function GenerateVisual({ started }: { started: boolean }) {
  const models = [
    { name: 'GPT-4',  role: 'Logic & structure',  progress: 92, delay: 0 },
    { name: 'Claude', role: 'Copy & tone',         progress: 78, delay: 110 },
    { name: 'Gemini', role: 'Design & vision',     progress: 85, delay: 220 },
    { name: 'Llama',  role: 'Speed & consistency', progress: 100, delay: 330 },
  ]
  return (
    <div className="rounded-2xl overflow-hidden border border-[#1c1c20]" style={{ background: 'linear-gradient(160deg,#111114 0%,#0a0a0d 100%)' }}>
      <div className="px-3 sm:px-5 pt-3 sm:pt-5 pb-2 sm:pb-3 border-b border-white/[0.05] flex items-center justify-between">
        <span className="text-[9px] sm:text-[11px] font-semibold text-white/25 tracking-widest uppercase">Generating</span>
        <div className="flex items-center gap-1">
          {[0,1,2].map(i => <div key={i} className="w-1 h-1 rounded-full bg-white/35" style={{ animation: started ? `pulse-dot 1s ease-in-out infinite ${i * 180}ms` : 'none' }} />)}
        </div>
      </div>
      <div className="p-3 sm:p-5 space-y-3 sm:space-y-4">
        {models.map((m) => (
          <div key={m.name} style={{ opacity: started ? 1 : 0, transform: started ? 'translateX(0)' : 'translateX(-14px)', transition: `opacity 0.55s cubic-bezier(0.22,1,0.36,1) ${m.delay}ms, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${m.delay}ms` }}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg border border-white/[0.08] bg-white/[0.04] flex items-center justify-center">
                  <span className="text-[8px] sm:text-[9px] font-black text-white/45">{m.name[0]}</span>
                </div>
                <span className="text-[11px] sm:text-[12px] font-semibold text-white/65">{m.name}</span>
                <span className="text-[9px] sm:text-[10px] text-white/22 hidden sm:inline">{m.role}</span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-bold text-white/30">{m.progress}%</span>
            </div>
            <div className="h-[3px] rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full rounded-full" style={{ width: started ? `${m.progress}%` : '0%', background: m.progress === 100 ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.25)', transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${m.delay + 200}ms` }} />
            </div>
          </div>
        ))}
        <div className="mt-1 rounded-xl border border-white/[0.06] bg-white/[0.018] p-2.5 sm:p-3.5" style={{ opacity: started ? 1 : 0, transition: 'opacity 0.6s ease 0.9s' }}>
          <p className="text-[9px] sm:text-[10px] text-white/[0.18] uppercase tracking-widest mb-2">Preview</p>
          <div className="space-y-1.5 sm:space-y-2">
            {['75%','55%','88%','42%'].map((w, i) => (
              <div key={i} className="h-[4px] sm:h-[5px] rounded-full bg-white/[0.07]" style={{ width: started ? w : '0%', transition: `width 0.7s cubic-bezier(0.22,1,0.36,1) ${1.1 + i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function DeployVisual({ started }: { started: boolean }) {
  const steps = ['Build', 'Bundle', 'Deploy', 'Live']
  return (
    <div className="rounded-2xl overflow-hidden border border-[#1c1c20]" style={{ background: 'linear-gradient(160deg,#111114 0%,#0a0a0d 100%)' }}>
      <div className="px-3 sm:px-5 pt-3 sm:pt-5 pb-2 sm:pb-3 border-b border-white/[0.05] flex items-center justify-between">
        <span className="text-[9px] sm:text-[11px] font-semibold text-white/25 tracking-widest uppercase">Deploy Pipeline</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" style={{ animation: started ? 'pulse-dot 2s ease-in-out infinite' : 'none' }} />
          <span className="text-[9px] sm:text-[10px] text-white/25">Live</span>
        </div>
      </div>
      <div className="p-3 sm:p-5">
        <div className="relative mb-5 sm:mb-7">
          <div className="absolute top-[12px] sm:top-[14px] left-[12px] sm:left-[14px] right-[12px] sm:right-[14px] h-px bg-white/[0.07]" />
          <div className="absolute top-[12px] sm:top-[14px] left-[12px] sm:left-[14px] h-px bg-white/20"
            style={{ width: started ? 'calc(100% - 24px)' : '0%', transition: 'width 1.3s cubic-bezier(0.22,1,0.36,1) 0.3s' }} />
          <div className="relative flex justify-between">
            {steps.map((s, i) => (
              <div key={s} className="flex flex-col items-center gap-1.5">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border z-10 flex items-center justify-center"
                  style={{ background: started ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.03)', borderColor: started ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)', transition: `background 0.35s ease ${0.3 + i * 0.25}s, border-color 0.35s ease ${0.3 + i * 0.25}s` }}>
                  <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: started ? 0.55 : 0.15, transition: `opacity 0.3s ease ${0.4 + i * 0.25}s` }} />
                  </svg>
                </div>
                <span className="text-[8px] sm:text-[9px] font-semibold text-white/25">{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 sm:p-4"
          style={{ opacity: started ? 1 : 0, transform: started ? 'translateY(0)' : 'translateY(10px)', transition: 'opacity 0.55s ease 1.5s, transform 0.55s cubic-bezier(0.22,1,0.36,1) 1.5s' }}>
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1" opacity="0.35" />
                <path d="M4 7c0-1.7 1.3-3 3-3s3 1.3 3 3" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.35" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] sm:text-[12px] font-semibold text-white/55">Deployed successfully</p>
              <p className="text-[9px] sm:text-[10px] text-white/22 font-mono truncate">your-app.synth.ai</p>
            </div>
            <span className="text-[13px] sm:text-[15px] font-black text-white/35 flex-shrink-0">2.4s</span>
          </div>
          <div className="flex gap-1.5 sm:gap-2">
            {['SSL ✓','CDN ✓','IPv6 ✓'].map(t => (
              <span key={t} className="text-[8px] sm:text-[9px] font-semibold text-white/28 border border-white/[0.07] px-1.5 sm:px-2 py-0.5 rounded-full">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const STEPS = [
  { num: '01', title: 'Describe', sub: 'Tell us what you want', body: 'Use plain language to describe your vision. As brief or detailed as you like — our AI understands context, tone, and intent without any setup.', detail: '"Build me a modern SaaS landing page with pricing tables, testimonials, and a dark mode toggle"', Visual: DescribeVisual },
  { num: '02', title: 'Generate', sub: 'AI builds it for you', body: 'Four AI models collaborate in real-time. Design, code, and optimization happen simultaneously — producing results no single model could match.', detail: 'GPT-4 handles logic, Claude refines copy, Gemini optimizes design, Llama ensures consistency.', Visual: GenerateVisual },
  { num: '03', title: 'Deploy', sub: 'Go live instantly', body: 'One click publishes everything. SSL, global CDN, preview URLs, and instant rollbacks are all handled automatically — zero configuration.', detail: 'Average deploy time: 2.4 seconds. Zero configuration required.', Visual: DeployVisual },
]

// ── 3D hover pill ────────────────────────────────────────────────────────────
function PillContainer({ detail, inView }: { detail: string; inView: boolean }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const isMoving = useRef(false)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    isMoving.current = true
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: ((e.clientY - r.top - r.height / 2) / r.height) * 10,
      y: -((e.clientX - r.left - r.width / 2) / r.width) * 10,
    })
  }
  const onLeave = () => { isMoving.current = false; setTilt({ x: 0, y: 0 }); setHovered(false) }
  const onEnter = () => setHovered(true)

  const isResting = tilt.x === 0 && tilt.y === 0

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onMouseEnter={onEnter}
      className="rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 cursor-default select-none"
      style={{
        opacity: inView ? 1 : 0,
        background: hovered ? 'var(--fg)' : 'var(--bg-card)',
        border: `1px solid ${hovered ? 'transparent' : 'var(--border)'}`,
        transform: inView
          ? `perspective(500px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.02 : 1})`
          : 'translateY(10px)',
        transformStyle: 'preserve-3d',
        transition: isResting
          ? `opacity 0.65s ease 0.38s, transform 0.55s cubic-bezier(0.22,1,0.36,1), background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease`
          : 'transform 0.07s ease, background 0.3s ease',
        boxShadow: hovered
          ? '0 24px 56px rgba(9,9,11,0.22), 0 6px 16px rgba(9,9,11,0.14)'
          : '0 2px 16px rgba(0,0,0,0.04)',
      }}
    >
      {/* Quote mark — pops forward in Z */}
      <div style={{ transform: 'translateZ(18px)', display: 'inline-block', marginBottom: 6, transition: 'transform 0.3s ease' }}>
        <svg width="18" height="13" viewBox="0 0 18 13" fill="none">
          <path d="M0 13V7.8C0 3.5 2.6 1.1 7.8 0l.9 1.7C6 2.6 4.3 3.9 4.3 6.5H7.8V13H0zm10.2 0V7.8c0-4.3 2.6-6.7 7.8-7.8l.9 1.7c-2.7.9-4.4 2.2-4.4 4.8h3.5V13h-7.8z"
            fill={hovered ? 'rgba(255,255,255,0.18)' : 'var(--border-strong)'}
            style={{ transition: 'fill 0.3s ease' }}
          />
        </svg>
      </div>
      <p
        className="text-[12px] sm:text-[12.5px] italic leading-relaxed"
        style={{
          color: hovered ? 'rgba(255,255,255,0.8)' : 'var(--fg-faint)',
          transform: 'translateZ(8px)',
          transition: 'color 0.3s ease',
        }}
      >
        {detail}
      </p>
    </div>
  )
}

function StepRow({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const { ref, inView } = useInView(0.12)
  const isEven = index % 2 === 0
  const { Visual } = step

  return (
    <div ref={ref} className={`step-row flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 sm:gap-12 lg:gap-20`}>

      {/* Text side — perspective wrapper for layered 3D feel */}
      <div className="flex-1 w-full lg:max-w-[440px]" style={{ perspective: '1000px' }}>

        {/* Ghost number — deepest Z layer */}
        <div className="ghost-number font-black leading-none select-none mb-1"
          style={{
            fontSize: 'clamp(4rem,10vw,7.5rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(9,9,11,0.08)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateZ(0px)' : 'translateZ(-60px) translateY(10px)',
            transition: 'opacity 0.8s ease 0.05s, transform 0.8s cubic-bezier(0.22,1,0.36,1) 0.05s',
          }}>
          {step.num}
        </div>

        {/* Tag — layer 1 */}
        <div className="flex items-center gap-2 mb-2 sm:mb-3"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView
              ? 'translateZ(6px)'
              : isEven ? 'translateX(-28px) translateZ(-30px)' : 'translateX(28px) translateZ(-30px)',
            transition: 'opacity 0.65s ease 0.12s, transform 0.65s cubic-bezier(0.22,1,0.36,1) 0.12s',
          }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--fg)' }} />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase" style={{ color: 'var(--fg-faint)' }}>{step.sub}</span>
        </div>

        {/* Title — highest Z, most prominent */}
        <h3 className="font-black tracking-[-0.03em] leading-[1.05] mb-3 sm:mb-4"
          style={{
            color: 'var(--fg)',
            fontSize: 'clamp(2rem,5vw,3rem)',
            opacity: inView ? 1 : 0,
            transform: inView
              ? 'translateZ(24px)'
              : isEven ? 'translateX(-28px) translateZ(-16px)' : 'translateX(28px) translateZ(-16px)',
            transition: 'opacity 0.7s ease 0.18s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.18s',
          }}>
          {step.title}
        </h3>

        {/* Animated rule */}
        <div className="h-px mb-4 sm:mb-5"
          style={{ background: 'var(--border)', transform: inView ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: isEven ? 'left' : 'right', transition: 'transform 0.8s cubic-bezier(0.22,1,0.36,1) 0.24s' }} />

        {/* Body — mid Z */}
        <p className="text-[14px] sm:text-[15px] leading-[1.7] mb-5 sm:mb-6"
          style={{
            color: 'var(--fg-faint)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateZ(4px)' : 'translateY(14px) translateZ(-12px)',
            transition: 'opacity 0.7s ease 0.3s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s',
          }}>
          {step.body}
        </p>

        {/* 3D interactive pill */}
        <PillContainer detail={step.detail} inView={inView} />
      </div>

      {/* Visual */}
      <div className="flex-1 w-full lg:max-w-[500px]"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : isEven ? 'translateX(28px)' : 'translateX(-28px)',
          transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1) 0.18s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.18s',
        }}>
        <TiltCard>
          <Visual started={inView} />
        </TiltCard>
      </div>
    </div>
  )
}

function BottomCTA() {
  const { ref, inView } = useInView(0.3)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    setTilt({
      x: ((y - r.height / 2) / r.height) * 8,
      y: -((x - r.width / 2) / r.width) * 8,
    })
    setGlowPos({
      x: (x / r.width) * 100,
      y: (y / r.height) * 100,
    })
  }

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  return (
    <div
      ref={ref}
      className="mt-16 sm:mt-20 lg:mt-28"
      style={{
        perspective: '1000px',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <div
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
        className="relative rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6 overflow-hidden"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.01 : 1})`,
          transition: tilt.x === 0 && !hovered
            ? 'transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease'
            : 'transform 0.08s ease, box-shadow 0.4s ease',
          transformStyle: 'preserve-3d',
          boxShadow: hovered
            ? '0 20px 60px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)'
            : '0 4px 32px rgba(0,0,0,0.04)',
        }}
      >
        {/* Moving spotlight glow */}
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${glowPos.x}% ${glowPos.y}%, rgba(99,102,241,0.07) 0%, transparent 70%)`,
          }}
        />

        {/* Shimmer border on hover */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${glowPos.x}% ${glowPos.y}%, rgba(99,102,241,0.25) 0%, transparent 70%)`,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '1px',
          }}
        />

        {/* Content — lifted above glow via translateZ */}
        <div className="relative z-10" style={{ transform: 'translateZ(12px)' }}>
          <p className="font-black text-[1.2rem] sm:text-[1.4rem] tracking-tight mb-1" style={{ color: 'var(--fg)' }}>
            Ready to try it?
          </p>
          <p className="text-[13px] sm:text-[14px]" style={{ color: 'var(--fg-faint)' }}>
            No credit card required. Free tier forever.
          </p>
        </div>

        <div
          className="relative z-10 flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto flex-shrink-0"
          style={{ transform: 'translateZ(20px)' }}
        >
          <a
            href="#"
            className="flex items-center justify-center gap-2 text-[13px] font-bold px-5 sm:px-6 py-3 rounded-full btn-press"
            style={{ background: 'var(--fg)', color: 'var(--bg)', boxShadow: hovered ? '0 8px 24px rgba(9,9,11,0.25)' : '0 4px 16px rgba(9,9,11,0.15)', transition: 'box-shadow 0.3s ease' }}
          >
            Start for free
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6h7M7 3.5L9.5 6 7 8.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#" className="text-center text-[13px] font-medium transition-colors link-underline py-3 sm:py-0" style={{ color: 'var(--fg-faint)' }}>
            See examples →
          </a>
        </div>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  const { ref, inView } = useInView(0.15)
  const sectionRef = useRef<HTMLElement>(null)
  const progressLineRef = useRef<HTMLDivElement>(null)

  // GSAP: ghost numbers parallax + progress line
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      // Ghost numbers float upward faster than surrounding content
      gsap.utils.toArray<HTMLElement>('.ghost-number').forEach((el) => {
        gsap.fromTo(el,
          { y: 40 },
          {
            y: -80,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('.step-row') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })

      // Progress line that fills as user scrolls through steps
      if (progressLineRef.current) {
        gsap.fromTo(progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top center',
              end: 'bottom center',
              scrub: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="how-it-works" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 relative" style={{ background: 'var(--bg)' }}>
      {/* Scroll progress line — left side */}
      <div ref={progressLineRef} className="absolute left-4 sm:left-8 lg:left-12 top-0 bottom-0 w-px hidden lg:block"
        style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.3) 50%, rgba(14,165,233,0.2) 100%)', transformOrigin: 'top', transform: 'scaleY(0)' }} />
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="mb-14 sm:mb-20 lg:mb-24">
          <div className="flex items-center gap-2 mb-4 sm:mb-5" style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.5s ease' }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--fg)' }} />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: 'var(--fg-placeholder)' }}>How it Works</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6">
            <h2 className="font-black tracking-[-0.03em] leading-[1.0]"
              style={{ color: 'var(--fg)', fontSize: 'clamp(2.4rem,6vw,4.5rem)', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 0.1s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s' }}>
              Three steps<br /><span style={{ color: 'var(--fg-faint)' }}>to launch.</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] lg:max-w-xs leading-relaxed lg:text-right"
              style={{ color: 'var(--fg-faint)', opacity: inView ? 1 : 0, transition: 'opacity 0.7s ease 0.2s' }}>
              From a single sentence to a live product — no setup, no DevOps, no compromise.
            </p>
          </div>
          <div className="mt-6 sm:mt-8 h-px"
            style={{ background: 'var(--border)', transform: inView ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left', transition: 'transform 1s cubic-bezier(0.22,1,0.36,1) 0.3s' }} />
        </div>
        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {STEPS.map((step, i) => <StepRow key={step.num} step={step} index={i} />)}
        </div>
        <BottomCTA />
      </div>
    </section>
  )
}
