import { useState, useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Tilt card ────────────────────────────────────────────────────────────────────────────────
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({ x: ((e.clientY - r.top - r.height / 2) / r.height) * 15, y: -((e.clientX - r.left - r.width / 2) / r.width) * 15 })
  }
  const onLeave = () => setTilt({ x: 0, y: 0 })
  return (
    <div onMouseMove={onMove} onMouseLeave={onLeave} className={className}
      style={{ transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transition: tilt.x === 0 ? 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' : 'transform 0.1s ease-out', transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  )
}

// ─── Animated counter ───────────────────────────────────────────────────────────────────────────
function Counter({ to, suffix = '', started }: { to: number; suffix?: string; started: boolean }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!started) return
    let raf: number
    const start = performance.now()
    const dur = 1400
    const step = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(e * to))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [started, to])
  return <>{val}{suffix}</>
}

// ─── Mockup: Multi-AI ─────────────────────────────────────────────────────────────────────────────
function MultiAIVisual({ started }: { started: boolean }) {
  const models = [
    { name: 'Model 01',  sub: 'Logic & reasoning', delay: 0 },
    { name: 'Model 02',  sub: 'Writing & nuance',  delay: 80 },
    { name: 'Model 03',  sub: 'Vision & search',   delay: 160 },
    { name: 'Model 04',  sub: 'Speed & privacy',   delay: 240 },
  ]
  return (
    <div className="relative rounded-2xl w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-0 rounded-2xl border border-white/[0.1] bg-[#050505] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.8)]" />
      <div className="relative px-5 pt-5 pb-3 border-b border-white/[0.08] flex items-center justify-between" style={{ transform: 'translateZ(20px)' }}>
        <span className="text-[11px] font-semibold text-white/50 tracking-[0.2em] uppercase">Active Models</span>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.08] shadow-inner">
          <span className="w-1.5 h-1.5 rounded-full bg-white" style={{ animation: 'pulse-dot 2s infinite' }} />
          <span className="text-[10px] text-white/60 font-medium">Orchestrating</span>
        </div>
      </div>
      <div className="relative p-5 space-y-3" style={{ transformStyle: 'preserve-3d' }}>
        {models.map((m, i) => (
          <div key={m.name} className="flex items-center gap-4 px-4 py-3 rounded-xl border border-white/[0.08]"
            style={{ background: 'rgba(255,255,255,0.01)', backdropFilter: 'blur(10px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)', transform: started ? `translateZ(${30 + i*15}px)` : 'translateZ(0) translateX(-20px)', opacity: started ? 1 : 0, transition: `opacity 0.6s ease ${m.delay}ms, transform 0.8s cubic-bezier(0.34,1.56,0.64,1) ${m.delay}ms` }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/[0.03] border border-white/10">
              <span className="text-[11px] font-semibold text-white">0{i+1}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-white/90">{m.name}</div>
              <div className="text-[10px] text-white/40 mt-0.5">{m.sub}</div>
            </div>
            <div className="flex gap-1" style={{ opacity: started ? 1 : 0, transition: `opacity 1s ease ${m.delay + 300}ms` }}>
              {[...Array(4)].map((_, j) => (
                <div key={j} className="w-[3px] rounded-full bg-white/40"
                  style={{ height: `${10 + Math.sin(i * 2 + j) * 8}px`, animation: started ? `pulse-dot ${0.8 + j * 0.2}s ease-in-out infinite ${j * 100}ms` : 'none' }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="relative px-5 pb-5" style={{ transform: 'translateZ(25px)' }}>
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-4" />
        <div className="flex items-center justify-between px-2">
          <span className="text-[11px] text-white/40 font-medium tracking-wide">Parallel execution</span>
          <span className="text-[11px] font-bold text-white bg-white/[0.05] border border-white/[0.1] px-3 py-1 rounded-full"><Counter to={4} suffix=" models" started={started} /></span>
        </div>
      </div>
    </div>
  )
}

// ─── Mockup: App Generator ──────────────────────────────────────────────────────────────────────────
function AppGenVisual({ started }: { started: boolean }) {
  const lines = [
    { w: '72%', delay: 0 }, { w: '55%', delay: 60 }, { w: '85%', delay: 120 },
    { w: '40%', delay: 180 }, { w: '65%', delay: 240 }, { w: '50%', delay: 300 },
  ]
  return (
    <div className="relative rounded-2xl w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-0 rounded-2xl border border-white/[0.1] bg-[#050505] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.8)]" />
      <div className="relative flex items-center gap-2.5 px-4 py-3 border-b border-white/[0.08]" style={{ transform: 'translateZ(10px)' }}>
        <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <div className="flex-1 mx-4">
          <div className="h-6 rounded-md bg-white/[0.02] border border-white/[0.05] flex items-center justify-center gap-2">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M7 1L4.5 5.5H1L4.5 8.5 3 13 7 10.5 11 13 9.5 8.5 13 5.5H9.5z" fill="white" opacity="0.3" /></svg>
            <span className="text-[10px] text-white/40 font-medium tracking-wide">synth.ai/app-gen</span>
          </div>
        </div>
      </div>
      <div className="relative p-5 space-y-4" style={{ transformStyle: 'preserve-3d' }}>
        <div className="px-4 py-3.5 rounded-xl border border-white/[0.15] bg-white/[0.02] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] backdrop-blur-sm" style={{ transform: 'translateZ(30px)' }}>
          <div className="text-[9px] text-white/50 mb-2 uppercase tracking-[0.2em] font-semibold">Prompt input</div>
          <div className="text-[13px] text-white/90 leading-relaxed font-medium">
            "Build a SaaS dashboard with dark mode and sidebar..."
            <span className="inline-block w-0.5 h-3.5 bg-white ml-2 align-middle" style={{ animation: 'pulse-dot 1s infinite' }} />
          </div>
        </div>
        <div className="relative px-5 py-4 rounded-xl border border-white/[0.08] bg-white/[0.01]" style={{ transform: 'translateZ(50px)' }}>
          <div className="space-y-3">
            {lines.map((l, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-[9px] text-white/20 w-4 font-mono">{i + 1}</span>
                <div className="h-1.5 rounded-full bg-white/[0.03] flex-1 overflow-hidden">
                  <div className="h-full rounded-full bg-white/60"
                    style={{ width: started ? l.w : '0%', transition: `width 1s cubic-bezier(0.16,1,0.3,1) ${l.delay + 300}ms` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-center gap-3" style={{ transform: 'translateZ(40px)' }}>
          <div className="flex-1 h-10 rounded-lg bg-white/[0.03] border border-white/[0.1] flex items-center px-4 gap-3">
            <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" style={{ animation: 'pulse-dot 1.5s infinite' }} />
            <span className="text-[11px] font-medium text-white/70">Generating components...</span>
          </div>
          <div className="w-12 h-10 rounded-lg bg-white/[0.02] border border-white/[0.08] flex items-center justify-center text-[12px] font-semibold text-white/50">
            <Counter to={94} started={started} />%
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Mockup: Image System ───────────────────────────────────────────────────────────────────────────
function ImageVisual({ started }: { started: boolean }) {
  return (
    <div className="relative rounded-2xl w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-0 rounded-2xl border border-white/[0.1] bg-[#050505] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.8)]" />
      <div className="relative px-5 pt-5 pb-4 border-b border-white/[0.08] flex items-center justify-between" style={{ transform: 'translateZ(20px)' }}>
        <span className="text-[11px] font-semibold text-white/50 tracking-[0.2em] uppercase">Image Studio</span>
        <div className="flex gap-1.5">
          {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20" />)}
        </div>
      </div>
      <div className="relative p-5" style={{ transformStyle: 'preserve-3d' }}>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="aspect-square rounded-xl border border-white/[0.1] overflow-hidden relative shadow-[0_16px_32px_-8px_rgba(0,0,0,0.8)]"
              style={{ background: `linear-gradient(135deg, rgba(255,255,255,${0.08 - i * 0.02}) 0%, rgba(255,255,255,0.01) 100%)`, transform: started ? `translateZ(${40 + (2-i)*15}px)` : 'translateZ(0)', transition: `transform 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i*150}ms` }}>
              {i === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/[0.03] backdrop-blur-[2px]">
                  <div className="w-8 h-8 rounded-lg border-2 border-white/30 flex items-center justify-center mb-2 bg-white/5">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <rect x="1" y="1" width="12" height="12" rx="3" stroke="white" strokeWidth="1.5" />
                      <circle cx="5" cy="5" r="1.5" fill="white" />
                      <path d="M1 9l4-3 2.5 2.5 2-1.5L13 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span className="text-[9px] font-semibold text-white/80 tracking-widest uppercase">Selected</span>
                  <div className="absolute inset-0 border border-white/40 rounded-xl"
                    style={{ opacity: started ? 1 : 0, transition: 'opacity 0.6s ease 0.3s' }} />
                </div>
              )}
              {i === 1 && <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent" style={{ opacity: started ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }} />}
              {i === 2 && <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent" style={{ opacity: started ? 1 : 0, transition: 'opacity 0.8s ease 0.5s' }} />}
            </div>
          ))}
        </div>
        <div className="flex gap-3 mb-5" style={{ transform: 'translateZ(30px)' }}>
          {[
            {label: 'Replace', icon: '⟳'}, 
            {label: 'Enhance', icon: '✨'}, 
            {label: 'Edit', icon: '✎'}
          ].map((btn, i) => (
            <button key={btn.label}
              className="flex-1 py-2.5 rounded-lg border border-white/[0.1] flex items-center justify-center gap-1.5 text-[11px] font-medium text-white/60 hover:text-white hover:bg-white/[0.05] transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.02)', opacity: started ? 1 : 0, transform: started ? 'translateY(0)' : 'translateY(12px)', transition: `opacity 0.6s ease ${0.4 + i * 0.1}s, transform 0.6s ease ${0.4 + i * 0.1}s` }}>
              <span className="text-[12px]">{btn.icon}</span> {btn.label}
            </button>
          ))}
        </div>
        <div className="px-4 py-3 rounded-xl border border-white/[0.1] bg-white/[0.02] flex items-center gap-3 backdrop-blur-sm" style={{ transform: 'translateZ(50px)' }}>
          <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" style={{ animation: 'pulse-dot 2s infinite' }} />
          <span className="text-[11px] font-semibold text-white/90">Context-aware generation active</span>
        </div>
      </div>
    </div>
  )
}

// ─── Mockup: Version Control ────────────────────────────────────────────────────────────────────────
function VersionVisual({ started }: { started: boolean }) {
  const versions = [
    { v: 'v0.4', time: 'Just now',    active: true },
    { v: 'v0.3', time: '2 hours ago', active: false },
    { v: 'v0.2', time: 'Yesterday',   active: false },
    { v: 'v0.1', time: '3 days ago',  active: false },
  ]
  return (
    <div className="relative rounded-2xl w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-0 rounded-2xl border border-white/[0.1] bg-[#050505] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.8)]" />
      <div className="relative px-5 pt-5 pb-4 border-b border-white/[0.08] flex items-center justify-between" style={{ transform: 'translateZ(20px)' }}>
        <span className="text-[11px] font-semibold text-white/50 tracking-[0.2em] uppercase">Version History</span>
        <div className="w-6 h-6 rounded-md bg-white/[0.03] border border-white/[0.1] flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v4l3 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" /><circle cx="6" cy="6" r="5" stroke="white" strokeWidth="1.5" opacity="0.6" /></svg>
        </div>
      </div>
      <div className="relative p-5 space-y-3" style={{ transformStyle: 'preserve-3d' }}>
        {versions.map((item, i) => (
          <div key={item.v} className="flex items-center gap-4 px-4 py-3.5 rounded-xl border transition-all duration-300 backdrop-blur-sm"
            style={{ background: item.active ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.01)', borderColor: item.active ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)', opacity: started ? 1 : 0, transform: started ? `translateZ(${60 - i*15}px)` : 'translateZ(0) translateX(20px)', transition: `opacity 0.6s ease ${i * 100}ms, transform 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 100}ms` }}>
            <div className="relative flex-shrink-0">
              <div className="w-8 h-8 rounded-lg border flex items-center justify-center"
                style={{ background: item.active ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.02)', borderColor: item.active ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.05)' }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5" stroke="white" strokeWidth="1.5" opacity={item.active ? 1 : 0.2} />
                  {item.active && <circle cx="7" cy="7" r="2" fill="white" />}
                </svg>
              </div>
              {i < versions.length - 1 && <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-4 bg-white/10" />}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[13px] font-semibold text-white/90">{item.v}</span>
              <span className="text-[11px] text-white/40 ml-2 font-medium">{item.time}</span>
            </div>
            {item.active
              ? <span className="text-[10px] font-semibold text-white bg-white/10 border border-white/20 px-3 py-1.5 rounded-full">Live</span>
              : <span className="text-[10px] font-medium text-white/40 hover:text-white/80 transition-colors cursor-pointer px-3 py-1.5">Restore</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Mockup: AI Agents ───────────────────────────────────────────────────────────────────────────────
function AgentsVisual({ started }: { started: boolean }) {
  const agents = [
    { name: 'UI Build',  sub: 'Interface logic', icon: 'UI', progress: 88 },
    { name: 'Backend',   sub: 'Data pipelines',  icon: 'BE', progress: 72 },
    { name: 'Review',    sub: 'Type checking',   icon: 'RV', progress: 95 },
    { name: 'Optimize',  sub: 'Performance',     icon: 'OP', progress: 61 },
  ]
  return (
    <div className="relative rounded-2xl w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-0 rounded-2xl border border-white/[0.1] bg-[#050505] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.8)]" />
      <div className="relative px-5 pt-5 pb-4 border-b border-white/[0.08] flex items-center justify-between" style={{ transform: 'translateZ(20px)' }}>
        <span className="text-[11px] font-semibold text-white/50 tracking-[0.2em] uppercase">Agent Network</span>
        <span className="text-[11px] font-medium text-white/70 bg-white/[0.02] border border-white/[0.1] px-3 py-1.5 rounded-full"><Counter to={4} suffix=" active" started={started} /></span>
      </div>
      <div className="relative p-5 grid grid-cols-2 gap-3" style={{ transformStyle: 'preserve-3d' }}>
        {agents.map((a, i) => (
          <div key={a.name} className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm flex flex-col"
            style={{ opacity: started ? 1 : 0, transform: started ? `translateZ(${40 + i*10}px)` : 'translateZ(0) translateY(12px)', transition: `opacity 0.6s ease ${i * 100}ms, transform 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 100}ms` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.05] border border-white/10">
                <span className="text-[11px] font-semibold text-white">{a.icon}</span>
              </div>
              <span className="text-[11px] font-medium text-white/70">{a.progress}%</span>
            </div>
            <div className="mb-4">
              <div className="text-[12px] font-medium text-white/90">{a.name}</div>
              <div className="text-[10px] text-white/40 mt-1">{a.sub}</div>
            </div>
            <div className="mt-auto h-[3px] rounded-full bg-white/[0.05] overflow-hidden">
              <div className="h-full rounded-full bg-white/60 shadow-[0_0_8px_rgba(255,255,255,0.4)]"
                style={{ width: started ? `${a.progress}%` : '0%', transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.1}s` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Mockup: Deploy ───────────────────────────────────────────────────────────────────────────────────
function DeployVisual({ started }: { started: boolean }) {
  const steps = [
    { label: 'Build',    time: '1.2s' },
    { label: 'Optimize', time: '0.4s' },
    { label: 'Deploy',   time: '0.8s' },
    { label: 'Live',     time: '—' },
  ]
  return (
    <div className="relative rounded-2xl w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-0 rounded-2xl border border-white/[0.1] bg-[#050505] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.8)]" />
      <div className="relative px-5 pt-5 pb-4 border-b border-white/[0.08] flex items-center justify-between" style={{ transform: 'translateZ(20px)' }}>
        <span className="text-[11px] font-semibold text-white/50 tracking-[0.2em] uppercase">Deploy Pipeline</span>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.15]">
          <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" style={{ animation: 'pulse-dot 2s infinite' }} />
          <span className="text-[10px] font-medium text-white/90">Live</span>
        </div>
      </div>
      <div className="relative p-6" style={{ transformStyle: 'preserve-3d' }}>
        <div className="relative flex items-center justify-between mb-8" style={{ transform: 'translateZ(30px)' }}>
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-white/[0.05]" />
          <div className="absolute top-4 left-0 h-0.5 bg-white/60 shadow-[0_0_12px_rgba(255,255,255,0.6)]"
            style={{ width: started ? '100%' : '0%', transition: 'width 1.5s cubic-bezier(0.16,1,0.3,1) 0.3s' }} />
          {steps.map((s, i) => (
            <div key={s.label} className="relative flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 backdrop-blur-md"
                style={{ background: started ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.02)', borderColor: started ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.1)', transition: `background 0.4s ease ${0.4 + i * 0.3}s, border-color 0.4s ease ${0.4 + i * 0.3}s` }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    style={{ opacity: started ? 1 : 0.1, transition: `opacity 0.4s ease ${0.4 + i * 0.3}s` }} />
                </svg>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[11px] font-medium text-white/90">{s.label}</span>
                <span className="text-[9px] text-white/40 mt-0.5">{s.time}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="px-5 py-4 rounded-xl border border-white/[0.1] bg-white/[0.02] backdrop-blur-sm" style={{ transform: 'translateZ(50px)' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
                <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"/><path d="M7 3.34V5a3 3 0 0 0 3 3v0a2 2 0 0 1 2 2v0c0 1.1.9 2 2 2v0a2 2 0 0 0 2-2v0c0-1.1.9-2 2-2h3.14"/><path d="M11 21.95V18a2 2 0 0 0-2-2v0a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/><circle cx="12" cy="12" r="10"/>
              </svg>
            </div>
            <div>
              <span className="block text-[13px] font-semibold text-white/90">Global Output</span>
              <span className="block text-[11px] text-white/40 font-mono mt-1">https://app.synth.ai</span>
            </div>
          </div>
          <div className="flex gap-2">
            {['Edge CDN', 'Secured', 'Optimized'].map(tag => (
              <span key={tag} className="text-[9px] uppercase tracking-wider font-semibold text-white/60 border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 rounded-full">{tag}</span>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between px-2" style={{ transform: 'translateZ(20px)' }}>
          <span className="text-[11px] text-white/40 uppercase tracking-widest font-semibold">Deploy Phase</span>
          <span className="text-[16px] font-semibold text-white"><Counter to={24} suffix="s" started={started} /></span>
        </div>
      </div>
    </div>
  )
}

// ─── Feature data ───────────────────────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    id: 'multi-ai', tag: 'Orchestration',
    headline: ['Four models.', 'One framework.'],
    body: 'Automated intelligence layering. Distinct AI models execute in parallel, merging logic, vision, code, and reasoning into a single cohesive output.',
    checks: ['Adaptive model dispatch', 'Parallel prompt execution', 'Self-correcting pipeline', 'Unified JSON responses'],
    imageRight: true, Visual: MultiAIVisual,
  },
  {
    id: 'app-gen', tag: 'Generation',
    headline: ['Abstract syntax.', 'Solidified code.'],
    body: 'Translate raw logic into scalable architecture instantaneously. No drag-and-drop templates; just clean, typed, maintainable React and Next.js.',
    checks: ['Strict typed output', 'Component-first approach', 'Aesthetic scaling', 'Deterministic generation'],
    imageRight: false, Visual: AppGenVisual,
  },
  {
    id: 'image', tag: 'Media',
    headline: ['Contextual', 'Rendering.'],
    body: 'Visuals generated specifically for their spatial context within the layout. Dimensions, aesthetic grading, and thematic consistency handled automatically.',
    checks: ['Spatially-aware placement', 'Real-time enhancement', 'Aesthetic inheritance', 'Lossless optimization'],
    imageRight: true, Visual: ImageVisual,
  },
  {
    id: 'version', tag: 'Safeguard',
    headline: ['Absolute.', 'Traceability.'],
    body: 'Every generation acts as an immutable commit. Navigate linearly across variations or fork branches of thought without losing previous context.',
    checks: ['Stateful timeline', 'Instantaneos rollback', 'Delta comparisons', 'Secure local persistence'],
    imageRight: false, Visual: VersionVisual,
  },
  {
    id: 'agents', tag: 'Autonomy',
    headline: ['Specialized.', 'Sub-agents.'],
    body: 'Deploy specific tasks to dedicated micro-agents. Let the UI builder refine styling while the backend optimizer structures your database schemas.',
    checks: ['Asynchronous processing', 'Domain-specific logic', 'Automated QA checks', 'Resource allocation'],
    imageRight: true, Visual: AgentsVisual,
  },
  {
    id: 'deploy', tag: 'Infrastructure',
    headline: ['Zero-config.', 'Deployment.'],
    body: 'Ship from staging to global edge nodes seamlessly. Caching, SSL, and DNS propagation orchestrated without manual intervention.',
    checks: ['Edge network distribution', 'Automatic SSL provisioning', 'Branch preview links', 'Atomic rollbacks'],
    imageRight: false, DeployVisual, Visual: DeployVisual,
  },
]

// ─── Check icon ────────────────────────────────────────────────────────────────────────────────────────
function Check({ inView, delay }: { inView: boolean; delay: number }) {
  return (
    <div className="w-[16px] h-[16px] rounded-sm border flex items-center justify-center flex-shrink-0"
      style={{
        background: inView ? 'rgba(255,255,255,0.05)' : 'transparent',
        borderColor: inView ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.1)',
        transition: `background 0.4s ease ${delay}ms, border-color 0.4s ease ${delay}ms`,
      }}>
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <path d="M1.5 4l1.5 1.5 3.5-3" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"
          style={{ opacity: inView ? 1 : 0, transition: `opacity 0.3s ease ${delay + 100}ms` }} />
      </svg>
    </div>
  )
}

// ─── Feature row ─────────────────────────────────────────────────────────────────────────────────────
function FeatureRow({ feature }: { feature: typeof FEATURES[0] }) {
  const { ref, inView } = useInView(0.15)
  const { Visual } = feature
  const rowRef = useRef<HTMLDivElement>(null)

  // GSAP parallax: text side and visual side at different scroll speeds
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !rowRef.current) return

    const ctx = gsap.context(() => {
      const textEl = rowRef.current?.querySelector('.feature-text') as HTMLElement
      const visualEl = rowRef.current?.querySelector('.feature-visual') as HTMLElement

      if (textEl) {
        gsap.fromTo(textEl,
          { y: 30 },
          {
            y: -15,
            ease: 'none',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
      if (visualEl) {
        gsap.fromTo(visualEl,
          { y: 50 },
          {
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
    }, rowRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={(el) => { (ref as React.MutableRefObject<HTMLDivElement | null>).current = el; (rowRef as React.MutableRefObject<HTMLDivElement | null>).current = el }}
      className={`flex flex-col ${feature.imageRight ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 sm:gap-16 lg:gap-24`}
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 1s ease, transform 1s cubic-bezier(0.16,1,0.3,1)' }}>

      {/* Text */}
      <div className="flex-1 w-full lg:max-w-[440px] feature-text">
        <div className="inline-flex items-center gap-3 mb-6"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(10px)', transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s' }}>
          <div className="h-px w-6 bg-white/30" />
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-white/50">{feature.tag}</span>
        </div>

        <h3 className="font-semibold tracking-[-0.04em] text-white leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.7s ease 0.15s, transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s' }}>
          {feature.headline.map((line, i) => (
            <span key={i} className={`block ${i === 1 ? 'text-white/40 font-normal' : ''}`}>{line}</span>
          ))}
        </h3>

        <p className="text-[14px] sm:text-[15px] text-white/50 leading-[1.8] mb-8 font-light"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)', transition: 'opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s' }}>
          {feature.body}
        </p>

        <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent mb-8"
          style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.35s' }} />

        <ul className="space-y-4">
          {feature.checks.map((check, i) => (
            <li key={check} className="flex items-center gap-4"
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(-10px)', transition: `opacity 0.6s ease ${0.4 + i * 0.1}s, transform 0.6s ease ${0.4 + i * 0.1}s` }}>
              <Check inView={inView} delay={400 + i * 100} />
              <span className="text-[13px] text-white/60 font-light tracking-wide">{check}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Visual */}
      <TiltCard className="flex-1 w-full lg:max-w-[560px] feature-visual">
        <Visual started={inView} />
      </TiltCard>
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────────────────────────────
export default function Features() {
  const { ref, inView } = useInView(0.2)

  return (
    <section id="features" className="py-24 sm:py-32 lg:py-40 px-4 sm:px-6 bg-transparent relative z-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div ref={ref} className="mb-20 sm:mb-28 lg:mb-32">
          <div className="flex items-center gap-3 mb-6"
            style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.6s ease' }}>
            <div className="h-px w-8 bg-white/30" />
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-white/40">Architecture</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 sm:gap-8">
            <h2 className="font-semibold tracking-[-0.04em] leading-[1.05] text-white"
              style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s' }}>
              Designed for clarity.<br />
              <span className="text-white/30 font-normal">Engineered for power.</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-white/40 lg:max-w-sm leading-relaxed lg:text-right font-light"
              style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.7s ease 0.2s' }}>
              Every layer of the stack optimized for minimal friction and maximum aesthetic output. Purely structural.
            </p>
          </div>
          <div className="mt-8 sm:mt-12 h-[1px] w-full bg-gradient-to-r from-white/10 via-white/5 to-transparent"
            style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left', transition: 'transform 1s cubic-bezier(0.16,1,0.3,1) 0.3s' }} />
        </div>

        {/* Rows */}
        <div className="space-y-24 sm:space-y-32 lg:space-y-48">
          {FEATURES.map((feature) => (
            <FeatureRow key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
