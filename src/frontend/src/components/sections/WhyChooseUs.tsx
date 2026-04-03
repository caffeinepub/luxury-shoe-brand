import { useScrollReveal } from "../../hooks/useScrollReveal";

const pillars = [
  {
    number: "01",
    title: "Premium Materials",
    description:
      "We source only the finest full-grain calfskin leathers from Italian and Spanish tanneries with generations of tradition. Each hide is hand-selected for grain quality and natural character.",
  },
  {
    number: "02",
    title: "Comfort & Durability",
    description:
      "Our Goodyear-welted construction ensures each pair can be resoled indefinitely. Built on anatomically correct lasts, our shoes are engineered to conform to your foot's unique profile over time.",
  },
  {
    number: "03",
    title: "Designed for the Modern Gentleman",
    description:
      "Classic silhouettes refined for the contemporary wardrobe. Our designs are neither trend-driven nor anachronistic — they transcend seasons and speak the timeless language of elegance.",
  },
];

function PillarCard({
  pillar,
  index,
}: { pillar: (typeof pillars)[0]; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>(0.15, index * 120);
  return (
    <div
      ref={ref}
      className="text-center md:text-left"
      data-ocid={`features.item.${index + 1}`}
    >
      <div className="mb-6">
        <span className="text-gold/30 font-serif text-5xl leading-none">
          {pillar.number}
        </span>
      </div>
      <h3 className="font-serif text-xl text-white tracking-wide mb-4">
        {pillar.title}
      </h3>
      <div className="gold-divider mb-5" />
      <p className="font-sans text-sm text-white/50 leading-[1.9]">
        {pillar.description}
      </p>
    </div>
  );
}

export function WhyChooseUs() {
  const headerRef = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section className="section-padding bg-charcoal" aria-label="Why Choose Us">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 lg:mb-20">
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-3">
            The Luxe Forma Standard
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-white tracking-tight">
            Why Discerning Men
            <br className="hidden sm:block" /> Choose Us
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.number} pillar={pillar} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
