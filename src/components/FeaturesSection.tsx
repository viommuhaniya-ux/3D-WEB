const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Drag-and-drop placement',
    description: 'Move any element precisely with pixel-level control. Snap to grid or free-place — your canvas, your rules.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Live preview changes',
    description: 'Every edit reflects instantly in a real browser preview. No refresh, no lag — just pure real-time feedback.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 10h3l2-6 4 12 2-6h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Fine-grained controls',
    description: 'Adjust spacing, typography, colors, and animations with surgical precision using a clean property panel.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 11v6M11 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Component library',
    description: 'Hundreds of pre-built, customizable components ready to drop in. Buttons, cards, navbars, heroes and more.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Version history',
    description: 'Every change is saved. Roll back to any point in time with a single click — never lose work again.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M17 10c0 3.866-3.134 7-7 7s-7-3.134-7-7 3.134-7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 3l4 0 0 4M17 3l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'One-click publish',
    description: 'Deploy to a live URL instantly. Custom domains, SSL, and global CDN included — zero config needed.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-28 px-6 bg-[#f5f5f5]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#aaaaaa] mb-4">Manual control</p>
            <h2
              className="text-[clamp(2rem,4.5vw,3.2rem)] font-light tracking-[-0.025em] text-[#0a0a0a] leading-tight"
              style={{ fontFamily: 'Instrument Serif, serif' }}
            >
              AI builds it.
              <br />
              <em className="italic">You perfect it.</em>
            </h2>
          </div>
          <p className="text-[15px] text-[#6b6b6b] max-w-sm leading-relaxed">
            After agents do the heavy lifting, a full suite of editing tools gives you complete creative control.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-white border border-[#ebebeb] rounded-2xl p-6 hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:border-[#d5d5d5] transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-lg bg-[#f0f0f0] group-hover:bg-[#0a0a0a] text-[#6b6b6b] group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-[15.5px] font-semibold text-[#0a0a0a] mb-2 tracking-tight">{feature.title}</h3>
              <p className="text-[13.5px] text-[#6b6b6b] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
