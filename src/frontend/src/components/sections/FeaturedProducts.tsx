import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { Shoe } from "../../backend.d";
import { useCart } from "../../context/CartContext";
import { useFeaturedShoes } from "../../hooks/useQueries";
import { useScrollReveal } from "../../hooks/useScrollReveal";

function ProductCard({ shoe, index }: { shoe: Shoe; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>(0.1, index * 80);
  const { addItem, openCart } = useCart();

  const availableSizes = shoe.sizes.map(Number).sort((a, b) => a - b);
  const defaultSize = availableSizes[0] ?? 9;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ shoe, quantity: 1, selectedSize: defaultSize });
    openCart();
    toast.success(`${shoe.name} added to cart`, {
      description: `UK Size ${defaultSize}`,
    });
  };

  return (
    <div ref={ref} data-ocid={`products.item.${index + 1}`}>
      <Link
        to="/product/$name"
        params={{ name: encodeURIComponent(shoe.name) }}
        className="group block bg-card product-card"
      >
        <div className="zoom-image-container aspect-[3/4] bg-card-foreground/5">
          <img
            src={shoe.imageUrl}
            alt={shoe.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="p-4 lg:p-5">
          <h3 className="font-serif text-base text-charcoal tracking-wide mb-1">
            {shoe.name}
          </h3>
          <p className="text-xs font-sans text-muted-foreground mb-3">
            {availableSizes.length} sizes available
          </p>
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg text-charcoal">
              £{shoe.price.toLocaleString()}
            </span>
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex items-center gap-1.5 text-xs font-sans tracking-widest uppercase text-charcoal/60 hover:text-gold transition-colors py-1"
              aria-label={`Add ${shoe.name} to cart`}
              data-ocid={`products.secondary_button.${index + 1}`}
            >
              <ShoppingBag size={13} />
              Add
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}

export function FeaturedProducts() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.05);
  const { data: shoes, isLoading } = useFeaturedShoes();

  return (
    <section className="section-padding bg-background" id="shop">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className="text-center mb-12 lg:mb-16">
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-3">
            Curated Selection
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-charcoal tracking-tight">
            New Arrivals
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </div>

        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            data-ocid="products.loading_state"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-card">
                <Skeleton className="aspect-[3/4] w-full" />
                <div className="p-5 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {(shoes ?? []).map((shoe, i) => (
              <ProductCard key={shoe.name} shoe={shoe} index={i} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="btn-dark inline-flex items-center gap-2 px-10 py-3.5"
            data-ocid="products.primary_button"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
