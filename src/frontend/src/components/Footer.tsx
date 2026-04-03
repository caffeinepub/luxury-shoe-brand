import { Link } from "@tanstack/react-router";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-cream border-t border-border">
      <div className="max-w-content mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl text-charcoal tracking-tight mb-3">
              LUXE <span className="text-gold">FORMA</span>
            </p>
            <p className="text-sm font-sans text-charcoal/60 leading-relaxed max-w-xs">
              Crafted for the modern gentleman who understands that true luxury
              lies in the details.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-xs font-sans tracking-widest uppercase text-charcoal/50 mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Shop All", to: "/shop" },
                { label: "Collections", to: "/shop" },
                { label: "Our Heritage", to: "/" },
                { label: "Contact", to: "/" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm font-sans text-charcoal/60 hover:text-gold transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h3 className="text-xs font-sans tracking-widest uppercase text-charcoal/50 mb-4">
              Connect
            </h3>
            <ul className="space-y-2 mb-6">
              <li className="text-sm font-sans text-charcoal/60">
                hello@luxeforma.com
              </li>
              <li className="text-sm font-sans text-charcoal/60">
                +44 (0) 20 7946 0123
              </li>
              <li className="text-sm font-sans text-charcoal/60">
                London, United Kingdom
              </li>
            </ul>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal/40 hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal/40 hover:text-gold transition-colors"
                aria-label="Twitter/X"
              >
                <SiX size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal/40 hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs font-sans text-charcoal/40">
            © {year} Luxe Forma. All rights reserved.
          </p>
          <p className="text-xs font-sans text-charcoal/40">
            Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
