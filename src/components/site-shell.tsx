import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import shootixLogo from "@/assets/shootix-logo.png.asset.json";

const navigation = [
  { label: "Who We Are", to: "/about" },
  { label: "What We Do", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Shoot Gallery", to: "/shoot-gallery" },
  { label: "Creator Gallery", to: "/creator-gallery" },
] as const;

function BrandMark() {
  return (
    <img className="brand-logo" src={shootixLogo.url} alt="SHOOTIX logo" width={72} height={72} />
  );
}

function SiteHeader() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
      <div className="site-header-inner container">
        <Link to="/" aria-label="SHOOTIX home" className="brand-link">
          <BrandMark />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              aria-current={pathname === item.to ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Button asChild className="header-cta" size="sm">
            <Link to="/contact">
              Let&apos;s talk <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            className="mobile-menu-trigger"
            variant="ghost"
            size="icon"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <Link to="/" aria-current={pathname === "/" ? "page" : undefined}>
            Home
          </Link>
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} aria-current={pathname === item.to ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <Link to="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
            Contact Us
          </Link>
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" aria-label="SHOOTIX home" className="brand-link">
              <BrandMark />
            </Link>
            <p className="footer-tagline">CREATE. EDIT. GROW.</p>
          </div>
          <p className="footer-statement">Let&apos;s create something worth watching.</p>
          <Button asChild variant="outline" className="footer-cta">
            <Link to="/contact">
              Start a project <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="footer-bottom">
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <Link to="/contact">Contact Us</Link>
          </nav>
          <span>© {new Date().getFullYear()} SHOOTIX</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}