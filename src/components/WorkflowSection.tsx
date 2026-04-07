const steps = [
  {
    number: '01',
    title: 'Describe your vision',
    description:
      'Type a plain-English prompt. Be as brief or detailed as you like — Synth understands context, tone, and intent.',
    detail: '"A modern SaaS landing page for a project management tool, clean and minimal, targeting developers"',
    isQuote: true,
  },
  {
    number: '02',
    title: 'Agents spring to work',
    description:
      'All four agents activate simultaneously. Structure plans the page, Design crafts the aesthetic, Code writes the components, Image generates the visuals.',
    detail: 'Average build time: 18 seconds',
    isQuote: false,
  },
  {
    number: '03',
    title: 'Review the result',
    description:
      'A fully functional, visually polished app appears in your browser. Inspect every element, section, and interaction.',
    detail: 'Live preview with hot reload',
    isQuote: false,
  },
  {
    number: '04',
    title: 'Refine to perfection',
    description:
      'Use the visual editor to drag, resize, restyle, and fine-tune. Or prompt again to regenerate specific sections.',
    detail: 'Unlimited iterations included',
    isQuote: false,
  },
  {
    number: '05',
    title: 'Ship with one click',
    description:
      'Deploy to a global CDN with your custom domain. Export clean code to your own repo. Done.',
    detail: 'Deploy in < 10 seconds',
    isQuote: false,
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#aaaaaa] mb-4">How it works</p>
          <h2
            className="text-[clamp(2rem,4.5vw,3.2rem)] font-light tracking-[-0.025em] text-[#0a0a0a] leading-tight"
            style={{ fontFamily: 'Instrument Serif, serif' }}
          >
            From prompt to published
            <br />
            <em className="italic">in five steps</em>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[39px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#e5e5e5] to-transparent hidden md:block" />

          <div className="flex flex-col gap-10">
            {steps.map((step) => (
              <div key={step.number} className="group flex gap-8 items-start">
                {/* Number bubble */}
                <div className="relative flex-shrink-0 w-20 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-white border-2 border-[#e5e5e5] group-hover:border-[#0a0a0a] flex items-center justify-center transition-all duration-300 z-10">
                    <span className="text-[11px] font-bold text-[#aaaaaa] group-hover:text-[#0a0a0a] transition-colors">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <h3 className="text-[18px] font-semibold text-[#0a0a0a] mb-2 tracking-tight">{step.title}</h3>
                  <p className="text-[14.5px] text-[#6b6b6b] leading-relaxed mb-3 max-w-xl">{step.description}</p>
                  <div className={`inline-flex items-center gap-2 ${
                    step.isQuote
                      ? 'bg-[#f5f5f5] border border-[#ebebeb] rounded-xl px-4 py-2.5'
                      : 'bg-[#0a0a0a] rounded-lg px-3 py-1.5'
                  }`}>
                    {step.isQuote ? (
                      <span className="text-[13px] text-[#6b6b6b] italic">{step.detail}</span>
                    ) : (
                      <span className="text-[11.5px] font-semibold text-white tracking-wide">{step.detail}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
