import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (location.pathname === '/login' || location.pathname === '/signup') return null;

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div
          ref={navRef}
          className={`mx-4 lg:mx-auto max-w-[1200px] transition-all duration-700 ease-out ${scrolled ? 'rounded-2xl' : ''}`}
          style={scrolled ? {
            background: 'var(--navbar-bg)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid var(--navbar-border)',
            boxShadow: 'var(--navbar-shadow)',
          } : {}}
        >
          <div className={`flex items-center justify-between px-5 transition-all duration-500 ${scrolled ? 'h-14' : 'h-16'}`}>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:rounded-lg"
                style={{ background: 'var(--fg)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="6" cy="6" r="2.5" fill="var(--bg)" />
                  <circle cx="18" cy="6" r="2.5" fill="var(--bg)" />
                  <circle cx="12" cy="18" r="2.5" fill="var(--bg)" />
                  <line x1="6" y1="6" x2="18" y2="6" stroke="var(--bg)" strokeWidth="1.2" />
                  <line x1="6" y1="6" x2="12" y2="18" stroke="var(--bg)" strokeWidth="1.2" />
                  <line x1="18" y1="6" x2="12" y2="18" stroke="var(--bg)" strokeWidth="1.2" />
                </svg>
              </div>
              <span className="text-base font-black tracking-tight transition-colors duration-300"
                style={{ color: 'var(--fg)' }}>
                Synth
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {['Agents', 'Features', 'Pricing'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`}
                  className="px-4 py-2 text-[13px] font-medium rounded-lg transition-all duration-200"
                  style={{ color: 'var(--fg-muted)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--fg)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--fg-muted)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                  {item}
                </a>
              ))}
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
              <Link to="/login"
                className="hidden sm:block text-[13px] font-medium transition-colors duration-200"
                style={{ color: 'var(--fg-muted)' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--fg)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--fg-muted)'}>
                Sign in
              </Link>
              <Link to="/signup">
                <span className="inline-flex text-[13px] font-bold px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-100"
                  style={{ background: 'var(--fg)', color: 'var(--bg)', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
                  Get Started
                </span>
              </Link>
              <button className="md:hidden p-2 -mr-2 transition-transform duration-200 hover:scale-110 active:scale-95"
                style={{ color: 'var(--fg)' }}
                onClick={() => setMobileOpen(true)}>
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60]"
            style={{ background: 'var(--mobile-menu-bg)' }}
          >
            <div className="flex items-center justify-between p-5">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'var(--fg)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="6" cy="6" r="2.5" fill="var(--bg)" />
                    <circle cx="18" cy="6" r="2.5" fill="var(--bg)" />
                    <circle cx="12" cy="18" r="2.5" fill="var(--bg)" />
                    <line x1="6" y1="6" x2="18" y2="6" stroke="var(--bg)" strokeWidth="1.2" />
                    <line x1="6" y1="6" x2="12" y2="18" stroke="var(--bg)" strokeWidth="1.2" />
                    <line x1="18" y1="6" x2="12" y2="18" stroke="var(--bg)" strokeWidth="1.2" />
                  </svg>
                </div>
                <span className="text-base font-black tracking-tight" style={{ color: 'var(--fg)' }}>Synth</span>
              </Link>
              <button onClick={() => setMobileOpen(false)}
                className="p-2 -mr-2 transition-transform duration-200 hover:scale-110 hover:rotate-90"
                style={{ color: 'var(--fg)' }}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-8 space-y-6">
              {['Agents', 'Features', 'Pricing'].map((item, i) => (
                <motion.a key={item} href={`#${item.toLowerCase()}`}
                  className="block text-2xl font-bold transition-colors"
                  style={{ color: 'var(--fg)' }}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}>
                  {item}
                </motion.a>
              ))}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <Link to="/login" className="block text-2xl font-bold transition-colors"
                  style={{ color: 'var(--fg)' }} onClick={() => setMobileOpen(false)}>
                  Sign in
                </Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <Link to="/signup"
                  className="block w-full text-base font-bold py-4 rounded-2xl mt-8 transition-colors text-center"
                  style={{ background: 'var(--fg)', color: 'var(--bg)' }}
                  onClick={() => setMobileOpen(false)}>
                  Get Started Free
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
