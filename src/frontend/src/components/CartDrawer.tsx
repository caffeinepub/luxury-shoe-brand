import { useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    totalItems,
  } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    void navigate({ to: "/checkout" });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-charcoal/40 z-50 backdrop-blur-sm"
            onClick={closeCart}
            data-ocid="cart.modal"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[420px] bg-cream z-50 flex flex-col shadow-luxury-lg"
            data-ocid="cart.sheet"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div>
                <h2 className="font-serif text-lg text-charcoal tracking-wide">
                  Your Cart
                </h2>
                <p className="text-xs text-muted-foreground font-sans mt-0.5">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="p-2 text-charcoal/50 hover:text-charcoal transition-colors"
                aria-label="Close cart"
                data-ocid="cart.close_button"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full gap-4 text-center"
                  data-ocid="cart.empty_state"
                >
                  <ShoppingBag size={48} className="text-charcoal/20" />
                  <div>
                    <p className="font-serif text-charcoal/60 text-base">
                      Your cart is empty
                    </p>
                    <p className="text-xs text-muted-foreground font-sans mt-1">
                      Discover our curated collection
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="btn-gold px-6 py-2 mt-2"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item, index) => (
                    <li
                      key={`${item.shoe.name}-${item.selectedSize}`}
                      className="flex gap-4 py-4 border-b border-border last:border-0"
                      data-ocid={`cart.item.${index + 1}`}
                    >
                      <div className="w-20 h-20 flex-shrink-0 bg-card rounded overflow-hidden">
                        <img
                          src={item.shoe.imageUrl}
                          alt={item.shoe.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-sm text-charcoal tracking-wide truncate">
                          {item.shoe.name}
                        </h3>
                        <p className="text-xs text-muted-foreground font-sans mt-0.5">
                          UK {item.selectedSize}
                        </p>
                        <p className="text-sm font-sans text-charcoal mt-1">
                          £{item.shoe.price.toLocaleString()}
                        </p>

                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.shoe.name,
                                item.selectedSize,
                                item.quantity - 1,
                              )
                            }
                            className="w-6 h-6 flex items-center justify-center border border-border rounded text-charcoal/60 hover:text-charcoal hover:border-charcoal transition-colors"
                            aria-label="Decrease quantity"
                            data-ocid={`cart.secondary_button.${index + 1}`}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-sans text-charcoal w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.shoe.name,
                                item.selectedSize,
                                item.quantity + 1,
                              )
                            }
                            className="w-6 h-6 flex items-center justify-center border border-border rounded text-charcoal/60 hover:text-charcoal hover:border-charcoal transition-colors"
                            aria-label="Increase quantity"
                            data-ocid={`cart.secondary_button.${index + 1}`}
                          >
                            <Plus size={12} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              removeItem(item.shoe.name, item.selectedSize)
                            }
                            className="ml-auto text-xs text-muted-foreground hover:text-destructive transition-colors font-sans"
                            data-ocid={`cart.delete_button.${index + 1}`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-border bg-cream">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-sans text-charcoal/70 tracking-wider uppercase">
                    Subtotal
                  </span>
                  <span className="font-serif text-lg text-charcoal">
                    £{subtotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-sans mb-4">
                  Shipping and taxes calculated at checkout
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-gold w-full py-3 px-6"
                  data-ocid="cart.primary_button"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
