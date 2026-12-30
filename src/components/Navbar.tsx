import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape key & lock body scroll when open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "The CA Couple", path: "/ca-couple", alias: "/the-ca-couple" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string, alias?: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return (
      location.pathname === path ||
      (alias && location.pathname === alias) ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2.5 lg:py-3"
          : "bg-white shadow-sm py-3 lg:py-4"
      }`}
    >
      <div className="container mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between gap-2">
          {/* Logo linking to Home */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg p-1 min-w-0 shrink"
            aria-label="Income Gain Solutions & Co. Home"
          >
            <img
              src="/logo..png"
              alt="Income Gain Solutions Logo"
              className="h-10 sm:h-12 lg:h-14 w-auto max-w-[190px] sm:max-w-none object-contain transition-transform group-hover:scale-[1.02]"
              width={180}
              height={64}
            />
            <img
              src="/CA .png"
              alt="ICAI Chartered Accountant Emblem"
              className="h-9 sm:h-10 lg:h-12 w-auto object-contain hidden sm:block shrink-0"
              width={56}
              height={56}
            />
          </Link>

          {/* Desktop Nav (switches at lg so iPad portrait never crowds) */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path, link.alias);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold whitespace-nowrap transition-all relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded ${
                    active
                      ? "text-gold-dark"
                      : "text-foreground/80 hover:text-gold-dark"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-dark rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action button */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <Button
              asChild
              variant="default"
              className="bg-navy hover:bg-navy-secondary text-white font-medium shadow-sm transition-all hover:shadow focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Link to="/contact">Get Consultation</Link>
            </Button>
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            type="button"
            className="lg:hidden text-foreground p-2 rounded-lg hover:bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Nav Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-full bg-navy/30 backdrop-blur-[1px] z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute top-full left-0 w-full max-h-[calc(100svh-72px)] overflow-y-auto bg-white shadow-xl border-t border-border py-4 px-4 sm:px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col gap-1.5 z-50 animate-in slide-in-from-top-2 duration-200"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path, link.alias);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-base font-medium py-3 px-3.5 rounded-xl transition-colors flex items-center justify-between min-h-[48px] ${
                    active
                      ? "bg-gold/10 text-gold-dark font-bold"
                      : "text-foreground hover:bg-navy/5"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                >
                  <span>{link.name}</span>
                  {active && (
                    <span className="w-2 h-2 rounded-full bg-gold-dark shrink-0" />
                  )}
                </Link>
              );
            })}
            <div className="pt-3 mt-1 border-t border-border/60">
              <Button
                asChild
                className="w-full bg-navy hover:bg-navy-secondary text-white font-semibold h-12 text-base"
              >
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Get Consultation
                </Link>
              </Button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
