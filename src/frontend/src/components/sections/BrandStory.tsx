import { useScrollReveal } from "../../hooks/useScrollReveal";

export function BrandStory() {
  const imageRef = useScrollReveal<HTMLDivElement>(0.15);
  const contentRef = useScrollReveal<HTMLDivElement>(0.15, 150);

  return (
    <section className="section-padding bg-card" id="heritage">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image with matte frame effect */}
          <div ref={imageRef} className="relative">
            <div className="relative z-10">
              <div className="border-[12px] border-cream shadow-luxury-lg">
                <div className="zoom-image-container aspect-[4/5]">
                  <img
                    src="/assets/generated/brand-story-craftsman.dim_800x900.jpg"
                    alt="Master craftsman at work"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              </div>
            </div>
            {/* Decorative border behind */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-gold/30 z-0" />
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-4">
              Est. 1987
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-charcoal tracking-tight mb-6">
              Our Heritage
            </h2>
            <div className="gold-divider mb-8" />

            <div className="space-y-5 text-charcoal/70 font-sans text-sm leading-[1.9]">
              <p>
                For nearly four decades, Luxe Forma has stood as a testament to
                the belief that footwear is not merely functional — it is the
                silent statement of a gentleman's character.
              </p>
              <p>
                Each shoe begins its journey in our Florence atelier, where
                master craftsmen with over twenty years of expertise select only
                the finest full-grain leathers. No shortcuts. No compromises.
                Every stitch, every welt, every last is a declaration of our
                unwavering commitment to excellence.
              </p>
              <p>
                We create for the man who understands that true luxury is not
                about what others see — but about the quiet confidence that
                comes from knowing what stands beneath you is flawless.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-border">
              {[
                { number: "38", label: "Years of Craft" },
                { number: "12", label: "Master Artisans" },
                { number: "4,200+", label: "Pairs Made Annually" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl text-gold">{stat.number}</p>
                  <p className="text-xs font-sans text-charcoal/50 mt-1 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
