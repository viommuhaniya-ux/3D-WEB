import ScrollReveal from './ScrollReveal';

const logos = [
  { name:'Vercel',      icon:<svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor"><path d="M8 0L16 14H0L8 0z"/></svg> },
  { name:'Stripe',      icon:<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2C5.6 2 2 5.6 2 10s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm.8 11.5c-1.7 0-3-.9-3.5-2.2l1.3-.5c.3.8 1 1.3 2.2 1.3 1 0 1.6-.4 1.6-1 0-.5-.3-.8-1.5-1.1l-.7-.2C8.7 9.4 8 8.7 8 7.7c0-1.3 1.1-2.2 2.7-2.2 1.4 0 2.5.7 3 1.8l-1.2.5c-.3-.7-.9-1-1.8-1-.9 0-1.4.4-1.4.9 0 .5.3.7 1.3 1l.7.2c1.6.4 2.4 1.1 2.4 2.2 0 1.4-1.1 2.4-2.9 2.4z"/></svg> },
  { name:'Linear',      icon:<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="M1 11.5L6.5 17l.5-.5L2 11l-.5.5zM1 8L10 17l.5-.5L1.5 7.5 1 8zM2.5 5L13 15.5l.5-.5L3 4.5 2.5 5zM5 2.5L15.5 13l.5-.5L5.5 2 5 2.5zM8 1l9 9-.5.5L7.5 1.5 8 1z"/></svg> },
  { name:'Notion',      icon:<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="14" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M4 4h5l3 3v5H4V4z"/></svg> },
  { name:'Figma',       icon:<svg width="13" height="18" viewBox="0 0 14 18" fill="none"><rect x="0.5" y="0.5" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.8"/><rect x="7.5" y="0.5" width="6" height="6" rx="3" fill="currentColor" opacity="0.6"/><rect x="0.5" y="7.5" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.4"/><rect x="0.5" y="14.5" width="6" height="3" rx="1.5" fill="currentColor" opacity="0.3"/><circle cx="10.5" cy="10.5" r="3" fill="currentColor" opacity="0.5"/></svg> },
  { name:'Supabase',    icon:<svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor"><path d="M9 0v10l6-10H9zM7 18V8L1 18h6z"/></svg> },
  { name:'GitHub',      icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg> },
  { name:'Tailwind',    icon:<svg width="20" height="12" viewBox="0 0 54 33" fill="currentColor"><path fillRule="evenodd" clipRule="evenodd" d="M27 0C19.8 0 15.3 3.6 13.5 10.8c2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 12.672 33.514 15.6 40.5 15.6c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 2.928 33.986 0 27 0zM13.5 15.6C6.3 15.6 1.8 19.2 0 26.4c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 28.272 20.014 31.2 27 31.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 18.528 20.486 15.6 13.5 15.6z"/></svg> },
  { name:'Prisma',      icon:<svg width="14" height="18" viewBox="0 0 24 32" fill="currentColor"><path d="M0 24.4L14.3 0l9.7 27.2L7.4 32 0 24.4z" opacity="0.9"/><path d="M14.3 0L24 27.2 7.4 32 14.3 0z" opacity="0.5"/></svg> },
];

const track = [...logos, ...logos, ...logos, ...logos];

export default function LogoBar() {
  return (
    <section className="py-14 overflow-hidden" style={{ background: 'var(--bg)' }}>
      <ScrollReveal className="text-center mb-8">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: 'var(--fg-placeholder)' }}>
          Powering the next generation of builders
        </p>
      </ScrollReveal>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'var(--logo-bar-fade-l)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'var(--logo-bar-fade-r)' }} />
        <div className="flex" style={{ width:'max-content', animation:'logoMarquee 40s linear infinite', willChange:'transform' }}>
          {track.map((logo,i) => (
            <div key={i} className="flex items-center gap-2.5 mx-10 cursor-default select-none transition-colors duration-300"
              style={{ color: 'var(--border-strong)' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--fg-faint)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--border-strong)'}>
              {logo.icon}
              <span className="text-[13px] font-semibold whitespace-nowrap">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
