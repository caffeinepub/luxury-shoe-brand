import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ChevronLeft,
  RefreshCw,
  Shield,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useAllShoes } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

const UK_SIZES = [6, 7, 8, 9, 10, 11, 12];

export function ProductDetailPage() {
  const { name } = useParams({ from: "/product/$name" });
  const { data: shoes, isLoading } = useAllShoes();
  const { addItem, openCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const contentRef = useScrollReveal<HTMLDivElement>(0.05);

  const shoe = shoes?.find((s) => s.name === decodeURIComponent(name ?? ""));
  const availableSizes = shoe
    ? shoe.sizes.map(Number).sort((a, b) => a - b)
    : [];

  const handleAddToCart = () => {
    if (!shoe) return;
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem({ shoe, quantity: 1, selectedSize });
    openCart();
    toast.success(`${shoe.name} added to cart`, {
      description: `UK Size ${selectedSize}`,
    });
  };

  if (isLoading) {
    return (
      <main className="page-enter min-h-screen pt-20 bg-background">
        <div className="max-w-content mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <Skeleton className="aspect-[4/5] w-full" />
            <div className="space-y-6 pt-8">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!shoe) {
    return (
      <main className="page-enter min-h-screen pt-24 bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="font-serif text-3xl text-charcoal/40 mb-4">
            Product not found
          </p>
          <Link to="/shop" className="btn-gold px-8 py-3">
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-enter min-h-screen bg-background pt-20">
      <div className="max-w-content mx-auto px-6 lg:px-8 py-12 lg:py-20">
        <nav className="flex items-center gap-2 mb-10" aria-label="Breadcrumb">
          <Link
            to="/shop"
            className="flex items-center gap-1 text-xs font-sans text-charcoal/50 hover:text-gold transition-colors"
            data-ocid="product.link"
          >
            <ChevronLeft size={14} />
            Back to Collection
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <div>
            <div className="zoom-image-container aspect-[4/5] bg-card shadow-luxury relative">
              <img
                src={shoe.imageUrl}
                alt={shoe.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div ref={contentRef} className="lg:py-8">
            <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-3">
              Luxury Collection
            </p>
            <h1 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-charcoal tracking-tight mb-2">
              {shoe.name}
            </h1>
            <p className="font-serif text-2xl text-charcoal/80 mb-6">
              £{shoe.price.toLocaleString()}
            </p>
            <div className="gold-divider mb-7" />

            <p className="font-sans text-sm text-charcoal/70 leading-[1.9] mb-8">
              {shoe.description}
            </p>

            {/* Sizes */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-sans tracking-widest uppercase text-charcoal/70">
                  Select Size (UK)
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {UK_SIZES.map((size) => {
                  const available = availableSizes.includes(size);
                  const selected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!available}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`w-11 h-11 text-sm font-sans border transition-all duration-150 ${
                        selected
                          ? "bg-charcoal text-cream border-charcoal"
                          : available
                            ? "bg-transparent text-charcoal border-border hover:border-charcoal hover:bg-charcoal/5"
                            : "bg-transparent text-charcoal/25 border-border cursor-not-allowed line-through"
                      }`}
                      aria-label={`UK size ${size}${!available ? ", unavailable" : ""}`}
                      data-ocid={`product.toggle.${size}`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {sizeError && (
                <p
                  className="text-xs text-destructive font-sans mt-2"
                  data-ocid="product.error_state"
                >
                  Please select a size to continue.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="btn-gold w-full flex items-center justify-center gap-3 py-4 text-sm mb-4"
              data-ocid="product.primary_button"
            >
              <ShoppingBag size={16} />
              Add to Cart
            </button>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-8 pt-8 border-t border-border">
              {[
                {
                  icon: Truck,
                  label: "Free Shipping",
                  sub: "On orders over £250",
                },
                {
                  icon: Shield,
                  label: "Secure Checkout",
                  sub: "256-bit SSL encryption",
                },
                {
                  icon: RefreshCw,
                  label: "Easy Returns",
                  sub: "30-day hassle-free",
                },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={20} className="mx-auto text-gold mb-1.5" />
                  <p className="text-xs font-sans text-charcoal tracking-wide">
                    {label}
                  </p>
                  <p className="text-[10px] font-sans text-muted-foreground mt-0.5 leading-tight">
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
