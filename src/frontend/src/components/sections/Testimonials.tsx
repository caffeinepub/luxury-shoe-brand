import { useScrollReveal } from "../../hooks/useScrollReveal";

const reviews = [
  {
    name: "James Whitmore",
    title: "Managing Director, London",
    rating: 5,
    text: "I've owned luxury shoes from the most prestigious houses. Luxe Forma stands apart — the fit, the finish, the way these shoes hold their form after two years of wear. Exceptional in every respect.",
  },
  {
    name: "Alexander Chen",
    title: "Investment Banker, Hong Kong",
    rating: 5,
    text: "When a client asks about my shoes, I know I'm wearing the right pair. The craftsmanship is immediately apparent — every detail executed with the precision of a Swiss watchmaker.",
  },
  {
    name: "Oliver Thornton",
    title: "Architect, New York",
    rating: 5,
    text: "For a man who values form and function in equal measure, Luxe Forma is the only answer. Classic enough for the boardroom, refined enough for the occasion that demands perfection.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => i).map((i) => (
        <span key={i} className="text-gold text-xs">
          ★
        </span>
      ))}
    </div>
  );
}

function ReviewCard({
  review,
  index,
}: { review: (typeof reviews)[0]; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>(0.15, index * 100);
  return (
    <div
      ref={ref}
      className="bg-card p-8 border border-border relative"
      data-ocid={`testimonials.item.${index + 1}`}
    >
      <span className="absolute top-6 right-8 font-serif text-5xl text-gold/15 leading-none select-none">
        &ldquo;
      </span>
      <StarRating count={review.rating} />
      <p className="font-sans text-sm text-charcoal/70 leading-[1.9] mt-5 mb-6 italic">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="border-t border-border pt-5">
        <p className="font-serif text-sm text-charcoal tracking-wide">
          {review.name}
        </p>
        <p className="text-xs font-sans text-muted-foreground mt-0.5">
          {review.title}
        </p>
      </div>
    </div>
  );
}

export function Testimonials() {
  const headerRef = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section className="section-padding bg-background">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-14">
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-3">
            Client Voices
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-charcoal tracking-tight">
            What Gentlemen Say
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <ReviewCard key={review.name} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
