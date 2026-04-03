import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openCart, totalItems } = useCart();
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — reset mobile menu on route change only
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  const isHomePage = location.pathname === "/";

  const navLinks = [
    { label: "Shop", to: "/shop" as const },
    { label: "Collections", to: "/shop" as const },
    { label: "Heritage", to: "/" as const },
    ...(isAdmin ? [{ label: "Admin", to: "/admin" as const }] : []),
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHomePage ? "bg-cream shadow-luxury" : "bg-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            to="/"
            className="font-serif text-xl lg:text-2xl tracking-tight"
            data-ocid="nav.link"
          >
            <span
              className={`transition-colors duration-300 ${
                !scrolled && isHomePage ? "text-white" : "text-charcoal"
              }`}
            >
              LUXE
            </span>
            <span className="text-gold"> FORMA</span>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`text-xs tracking-widest uppercase font-sans transition-colors duration-200 hover:text-gold ${
                  !scrolled && isHomePage
                    ? "text-white/80 hover:text-gold"
                    : "text-charcoal/70 hover:text-charcoal"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 lg:gap-4">
            <button
              type="button"
              className={`hidden lg:flex p-2 rounded transition-colors ${
                !scrolled && isHomePage
                  ? "text-white/70 hover:text-white"
                  : "text-charcoal/60 hover:text-charcoal"
              }`}
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              onClick={identity ? clear : login}
              disabled={isLoggingIn}
              className={`hidden lg:flex p-2 rounded transition-colors ${
                !scrolled && isHomePage
                  ? "text-white/70 hover:text-white"
                  : "text-charcoal/60 hover:text-charcoal"
              }`}
              aria-label={identity ? "Log out" : "Log in"}
              data-ocid="nav.link"
            >
              <User size={18} />
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative p-2 rounded transition-colors"
              aria-label={`Open cart, ${totalItems} items`}
              data-ocid="nav.link"
            >
              <ShoppingBag
                size={20}
                className={`transition-colors ${
                  !scrolled && isHomePage ? "text-white" : "text-charcoal"
                }`}
              />
              {totalItems > 0 && (
                <span className="cart-badge absolute -top-0.5 -right-0.5 text-[10px]">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              className={`lg:hidden p-2 ${
                !scrolled && isHomePage ? "text-white" : "text-charcoal"
              }`}
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t border-border">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-xs tracking-widest uppercase font-sans text-charcoal/70 hover:text-charcoal py-1"
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={identity ? clear : login}
              className="text-xs tracking-widest uppercase font-sans text-charcoal/70 hover:text-charcoal py-1 text-left"
              data-ocid="nav.link"
            >
              {isLoggingIn
                ? "Connecting..."
                : identity
                  ? "Sign Out"
                  : "Sign In"}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
