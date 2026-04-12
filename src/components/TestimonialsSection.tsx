import { TestimonialsColumn } from "./ui/testimonials-columns-1";
import { motion } from "motion/react";

const testimonials = [
  {
    text: "I built and shipped a complete SaaS landing page in 22 minutes. What used to take me 3 days is now a lunch break.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "James Chen",
    role: "Indie Hacker",
  },
  {
    text: "The AI agents understand design principles better than most junior designers. The output is production-ready every time.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Sarah Mitchell",
    role: "Design Lead at Vercel",
  },
  {
    text: "We replaced our entire prototyping workflow with Synth. From idea to deployed site in under an hour — it's unreal.",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    name: "Marcus Rivera",
    role: "CTO at LaunchPad",
  },
  {
    text: "The code quality surprised me most. Clean React components, proper semantics, accessible markup. Not the typical AI slop.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Priya Sharma",
    role: "Senior Frontend Engineer",
  },
  {
    text: "Our agency ships 4x more client projects per month now. Synth handles the heavy lifting so we focus on strategy.",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    name: "David Park",
    role: "Agency Founder",
  },
  {
    text: "I was skeptical about AI-generated sites. After seeing Synth's output, I'm a convert. The design sense is remarkable.",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
    name: "Elena Kowalski",
    role: "Product Manager",
  },
  {
    text: "From concept to deployment in minutes. The multi-agent approach actually works — each agent adds real value to the pipeline.",
    image: "https://randomuser.me/api/portraits/men/86.jpg",
    name: "Amir Hassan",
    role: "Full-Stack Developer",
  },
  {
    text: "We use Synth for all our landing pages now. The consistency and speed are unmatched by any tool we've tried.",
    image: "https://randomuser.me/api/portraits/women/79.jpg",
    name: "Lisa Nakamura",
    role: "Marketing Director",
  },
  {
    text: "The visual editor on top of AI generation is the killer feature. Quick AI draft, then pixel-perfect human refinement.",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    name: "Tom Bradley",
    role: "UX Designer",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 60%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 right-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 60%)', filter: 'blur(80px)' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-10 sm:mb-14"
        >
          {/* Tag */}
          <div className="flex items-center gap-2 mb-4 sm:mb-5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--fg)' }} />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: 'var(--fg-placeholder)' }}>
              Testimonials
            </span>
          </div>

          {/* Heading */}
          <h2
            className="font-black tracking-[-0.03em] leading-[1.0] text-center"
            style={{ fontSize: 'clamp(2.2rem,6vw,4.5rem)', color: 'var(--fg)' }}
          >
            Loved by<br />
            <span style={{ color: 'var(--fg-faint)' }}>builders everywhere.</span>
          </h2>

          <p className="text-center mt-5 text-[14px] sm:text-[15px] leading-relaxed" style={{ color: 'var(--fg-faint)' }}>
            Join thousands of creators, developers, and teams shipping with collective intelligence.
          </p>

          {/* Divider */}
          <div className="mt-6 sm:mt-8 h-px w-full"
            style={{ background: 'var(--border)' }} />
        </motion.div>

        {/* Scrolling testimonial columns with mask */}
        <div
          className="flex justify-center gap-6 max-h-[740px] overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)',
          }}
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
}
