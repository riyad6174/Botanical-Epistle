"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";

const navLinks = [
  { label: "Shop Plants", href: "/plants" },
  { label: "Plant Stories", href: "/stories" },
  { label: "About Us", href: "/about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary shadow-xl"
          : "bg-primary/60 backdrop-blur-md border-b border-on-primary/10"
      }`}
      role="banner"
    >
      <div className="container-main">
        <div className="h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="text-headline-sm font-heading font-bold text-on-primary"
              aria-label="The Botanical Epistle Home"
            >
              The Botanical Epistle
            </Link>
            <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-label-md font-body font-medium text-on-primary/80 hover:text-on-primary transition-colors duration-200 nav-link"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-on-primary">
            <button
              className="p-2 hover:opacity-80 transition-opacity active:scale-95 duration-150"
              aria-label="Search"
            >
              <span className="material-symbols-outlined text-xl">search</span>
            </button>
            <button
              onClick={toggleCart}
              className="relative p-2 hover:opacity-80 transition-opacity active:scale-95 duration-150"
              aria-label={`Shopping bag (${totalItems} items)`}
            >
              <span className="material-symbols-outlined text-xl">shopping_bag</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-on-error text-xs font-bold rounded-full flex items-center justify-center ring-2 ring-on-primary/90">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <span className="material-symbols-outlined text-xl">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav id="mobile-menu" className="lg:hidden py-4 border-t border-on-primary/20" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-label-md font-body font-medium text-on-primary/80 hover:text-on-primary transition-colors duration-200 block py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}