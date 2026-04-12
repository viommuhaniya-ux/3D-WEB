import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import SmoothScroll from './components/SmoothScroll';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoBar from './components/LogoBar';

// Lazy-loaded components for better performance & reduced initial bundle
const StatsSection = lazy(() => import('./components/StatsSection'));
const Features = lazy(() => import('./components/Features'));
const HowItWorks = lazy(() => import('./components/HowItWorks'));
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'));
const PricingSection = lazy(() => import('./components/PricingSection'));
const CTASection = lazy(() => import('./components/CTASection'));
const Footer = lazy(() => import('./components/Footer'));
const AuthPage = lazy(() => import('./pages/AuthPage'));

function HomePage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
        <CursorGlow />
        <Navbar />
        {/* Above the fold (eagerly rendered for LCP) */}
        <section data-section="hero"><Hero /></section>
        <section data-section="logos"><LogoBar /></section>

        {/* Below the fold (lazy loaded sequentially without blocking) */}
        <Suspense fallback={<div className="h-[50vh] w-full" aria-hidden="true" />}>
          <section data-section="stats"><StatsSection /></section>
          <section data-section="features"><Features /></section>
          <section data-section="how-it-works"><HowItWorks /></section>
          <section data-section="testimonials"><TestimonialsSection /></section>
          <section data-section="pricing"><PricingSection /></section>
          <section data-section="cta"><CTASection /></section>
          <Footer />
        </Suspense>
      </div>
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen w-full bg-[var(--bg)]" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/signup" element={<AuthPage mode="signup" />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}
