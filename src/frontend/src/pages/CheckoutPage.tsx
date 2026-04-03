import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { usePlaceOrder } from "../hooks/useQueries";

type Step = "shipping" | "review" | "confirmation";

interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
}

const EMPTY_SHIPPING: ShippingInfo = {
  firstName: "",
  lastName: "",
  email: "",
  address: "",
  city: "",
  postcode: "",
  country: "United Kingdom",
};

export function CheckoutPage() {
  const [step, setStep] = useState<Step>("shipping");
  const [shipping, setShipping] = useState<ShippingInfo>(EMPTY_SHIPPING);
  const { items, subtotal, clearCart } = useCart();
  const { mutateAsync: placeOrder, isPending } = usePlaceOrder();
  const { login, identity } = useInternetIdentity();
  // navigate is available but we use step state, keeping it for potential use
  const _navigate = useNavigate();

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const required: (keyof ShippingInfo)[] = [
      "firstName",
      "lastName",
      "email",
      "address",
      "city",
      "postcode",
    ];
    const missing = required.filter((k) => !shipping[k].trim());
    if (missing.length > 0) {
      toast.error("Please complete all required fields.");
      return;
    }
    setStep("review");
  };

  const handlePlaceOrder = async () => {
    if (!identity) {
      login();
      return;
    }
    try {
      const shoeNames = items.map((i) => i.shoe.name);
      await placeOrder(shoeNames);
      clearCart();
      setStep("confirmation");
    } catch {
      toast.error("Order failed. Please try again.");
    }
  };

  if (step === "confirmation") {
    return (
      <main className="page-enter min-h-screen bg-background flex items-center justify-center pt-20">
        <div
          className="text-center max-w-md px-6"
          data-ocid="checkout.success_state"
        >
          <CheckCircle size={56} className="mx-auto text-gold mb-6" />
          <h1 className="font-serif text-3xl text-charcoal mb-3">
            Order Confirmed
          </h1>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-sm font-sans text-charcoal/60 leading-relaxed mb-8">
            Thank you, {shipping.firstName}. Your order has been placed and our
            team will have it prepared with the utmost care. Confirmation
            details have been sent to {shipping.email}.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="btn-gold px-8 py-3"
              data-ocid="checkout.primary_button"
            >
              Return to Home
            </Link>
            <Link
              to="/shop"
              className="btn-dark px-8 py-3"
              data-ocid="checkout.secondary_button"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const total = subtotal;

  return (
    <main className="page-enter min-h-screen bg-background pt-20 pb-20">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Steps */}
        <div className="flex items-center justify-center gap-3 py-8 mb-8">
          {(["shipping", "review"] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`flex items-center gap-2 ${
                  step === s
                    ? "text-gold"
                    : s === "shipping" && step === "review"
                      ? "text-charcoal/40"
                      : "text-charcoal/25"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-sans border ${
                    step === s
                      ? "bg-gold border-gold text-cream"
                      : s === "shipping" && step === "review"
                        ? "border-charcoal/30 text-charcoal/40"
                        : "border-charcoal/20 text-charcoal/20"
                  }`}
                >
                  {i + 1}
                </div>
                <span className="text-xs font-sans tracking-widest uppercase hidden sm:block">
                  {s === "shipping" ? "Shipping" : "Review"}
                </span>
              </div>
              {i < 1 && <ChevronRight size={14} className="text-charcoal/20" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === "shipping" && (
              <form onSubmit={handleShippingSubmit} data-ocid="checkout.modal">
                <h2 className="font-serif text-2xl text-charcoal mb-8">
                  Shipping Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                      First Name *
                    </Label>
                    <Input
                      value={shipping.firstName}
                      onChange={(e) =>
                        setShipping((p) => ({
                          ...p,
                          firstName: e.target.value,
                        }))
                      }
                      className="bg-card border-border rounded-none focus:ring-gold font-sans text-sm"
                      placeholder="James"
                      data-ocid="checkout.input"
                      autoComplete="given-name"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                      Last Name *
                    </Label>
                    <Input
                      value={shipping.lastName}
                      onChange={(e) =>
                        setShipping((p) => ({ ...p, lastName: e.target.value }))
                      }
                      className="bg-card border-border rounded-none focus:ring-gold font-sans text-sm"
                      placeholder="Whitmore"
                      data-ocid="checkout.input"
                      autoComplete="family-name"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                    Email Address *
                  </Label>
                  <Input
                    type="email"
                    value={shipping.email}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, email: e.target.value }))
                    }
                    className="bg-card border-border rounded-none focus:ring-gold font-sans text-sm"
                    placeholder="james@example.com"
                    data-ocid="checkout.input"
                    autoComplete="email"
                  />
                </div>

                <div className="mb-5">
                  <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                    Address *
                  </Label>
                  <Input
                    value={shipping.address}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, address: e.target.value }))
                    }
                    className="bg-card border-border rounded-none focus:ring-gold font-sans text-sm"
                    placeholder="12 Mayfair Street"
                    data-ocid="checkout.input"
                    autoComplete="street-address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                  <div className="sm:col-span-1">
                    <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                      City *
                    </Label>
                    <Input
                      value={shipping.city}
                      onChange={(e) =>
                        setShipping((p) => ({ ...p, city: e.target.value }))
                      }
                      className="bg-card border-border rounded-none focus:ring-gold font-sans text-sm"
                      placeholder="London"
                      data-ocid="checkout.input"
                      autoComplete="address-level2"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                      Postcode *
                    </Label>
                    <Input
                      value={shipping.postcode}
                      onChange={(e) =>
                        setShipping((p) => ({ ...p, postcode: e.target.value }))
                      }
                      className="bg-card border-border rounded-none focus:ring-gold font-sans text-sm"
                      placeholder="W1K 1AA"
                      data-ocid="checkout.input"
                      autoComplete="postal-code"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                      Country
                    </Label>
                    <Input
                      value={shipping.country}
                      onChange={(e) =>
                        setShipping((p) => ({ ...p, country: e.target.value }))
                      }
                      className="bg-card border-border rounded-none focus:ring-gold font-sans text-sm"
                      placeholder="United Kingdom"
                      data-ocid="checkout.input"
                      autoComplete="country-name"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full sm:w-auto px-12 py-3.5"
                  data-ocid="checkout.submit_button"
                >
                  Continue to Review
                </button>
              </form>
            )}

            {step === "review" && (
              <div data-ocid="checkout.panel">
                <h2 className="font-serif text-2xl text-charcoal mb-8">
                  Review Your Order
                </h2>

                <div className="bg-card p-6 mb-6 border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-sans tracking-widest uppercase text-charcoal/50">
                      Shipping To
                    </h3>
                    <button
                      type="button"
                      onClick={() => setStep("shipping")}
                      className="text-xs font-sans text-gold hover:underline"
                      data-ocid="checkout.edit_button"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="font-sans text-sm text-charcoal">
                    {shipping.firstName} {shipping.lastName}
                  </p>
                  <p className="font-sans text-sm text-charcoal/60">
                    {shipping.address}
                  </p>
                  <p className="font-sans text-sm text-charcoal/60">
                    {shipping.city}, {shipping.postcode}
                  </p>
                  <p className="font-sans text-sm text-charcoal/60">
                    {shipping.country}
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {items.map((item, idx) => (
                    <div
                      key={`${item.shoe.name}-${item.selectedSize}`}
                      className="flex gap-4"
                      data-ocid={`checkout.item.${idx + 1}`}
                    >
                      <div className="w-16 h-16 flex-shrink-0 overflow-hidden">
                        <img
                          src={item.shoe.imageUrl}
                          alt={item.shoe.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-serif text-sm text-charcoal">
                          {item.shoe.name}
                        </p>
                        <p className="text-xs font-sans text-muted-foreground">
                          UK {item.selectedSize} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-serif text-sm text-charcoal">
                        £{(item.shoe.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                {!identity && (
                  <div className="bg-accent/50 border border-gold/20 p-4 mb-6 text-sm font-sans text-charcoal/70">
                    Please{" "}
                    <button
                      type="button"
                      onClick={login}
                      className="text-gold hover:underline font-medium"
                    >
                      sign in
                    </button>{" "}
                    to complete your purchase.
                  </div>
                )}

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isPending}
                  className="btn-gold w-full sm:w-auto px-12 py-3.5 flex items-center gap-2 justify-center"
                  data-ocid="checkout.confirm_button"
                >
                  {isPending ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    "Place Order"
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <aside>
            <div className="bg-card p-6 border border-border sticky top-24">
              <h3 className="font-serif text-base text-charcoal mb-5 tracking-wide">
                Order Summary
              </h3>
              <Separator className="mb-5" />

              <ul className="space-y-3 mb-5">
                {items.map((item) => (
                  <li
                    key={`${item.shoe.name}-${item.selectedSize}`}
                    className="flex justify-between text-sm"
                  >
                    <span className="font-sans text-charcoal/70 truncate max-w-[160px]">
                      {item.shoe.name} ×{item.quantity}
                    </span>
                    <span className="font-sans text-charcoal">
                      £{(item.shoe.price * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <Separator className="mb-5" />
              <div className="flex justify-between mb-2">
                <span className="text-xs font-sans text-charcoal/60 uppercase tracking-wider">
                  Subtotal
                </span>
                <span className="font-sans text-sm text-charcoal">
                  £{subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between mb-5">
                <span className="text-xs font-sans text-charcoal/60 uppercase tracking-wider">
                  Shipping
                </span>
                <span className="font-sans text-sm text-gold">Free</span>
              </div>
              <Separator className="mb-5" />
              <div className="flex justify-between">
                <span className="text-sm font-sans text-charcoal font-medium uppercase tracking-wider">
                  Total
                </span>
                <span className="font-serif text-xl text-charcoal">
                  £{total.toLocaleString()}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
