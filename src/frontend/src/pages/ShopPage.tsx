import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Shoe } from "../backend.d";
import { useCart } from "../context/CartContext";
import { useAllShoes } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

function ShopCard({ shoe, index }: { shoe: Shoe; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>(0.1, (index % 4) * 60);
  const { addItem, openCart } = useCart();
  const availableSizes = shoe.sizes.map(Number).sort((a, b) => a - b);
  const defaultSize = availableSizes[0] ?? 9;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ shoe, quantity: 1, selectedSize: defaultSize });
    openCart();
    toast.success(`${shoe.name} added to cart`);
  };

  return (
    <div ref={ref} data-ocid={`shop.item.${index + 1}`}>
      <Link
        to="/product/$name"
        params={{ name: encodeURIComponent(shoe.name) }}
        className="group block bg-card product-card"
      >
        <div className="zoom-image-container aspect-[3/4]">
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
              onClick={handleAdd}
              className="flex items-center gap-1.5 text-xs font-sans tracking-widest uppercase text-charcoal/60 hover:text-gold transition-colors"
              data-ocid={`shop.secondary_button.${index + 1}`}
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

export function ShopPage() {
  const { data: shoes, isLoading } = useAllShoes();
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">(
    "default",
  );
  const headerRef = useScrollReveal<HTMLDivElement>(0.05);

  const sorted = [...(shoes ?? [])].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return 0;
  });

  return (
    <main className="page-enter min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        <div
          ref={headerRef}
          className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-2">
              Explore
            </p>
            <h1 className="font-serif text-4xl lg:text-5xl text-charcoal tracking-tight">
              The Collection
            </h1>
            <div className="gold-divider mt-3" />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="text-xs font-sans tracking-widest uppercase bg-card border border-border text-charcoal/70 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-gold"
            data-ocid="shop.select"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            data-ocid="shop.loading_state"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-card">
                <Skeleton className="aspect-[3/4] w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-24" data-ocid="shop.empty_state">
            <p className="font-serif text-2xl text-charcoal/40">
              No products available yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {sorted.map((shoe, i) => (
              <ShopCard key={shoe.name} shoe={shoe} index={i} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
