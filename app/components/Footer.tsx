"use client";

import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop Plants", href: "/plants" },
  { label: "Plant Stories", href: "/stories" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/about" },
];

const customerService = [
  { label: "My Account", href: "/checkout" },
  { label: "Order Tracking", href: "/checkout" },
  { label: "Shipping & Delivery", href: "/about" },
  { label: "Returns & Refunds", href: "/about" },
  { label: "FAQs", href: "/about" },
];

const socialLinks = [
  { icon: "share", label: "Share", href: "#" },
  { icon: "photo_camera", label: "Instagram", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary" role="contentinfo">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-20 max-w-container-max mx-auto">
        <div className="col-span-1 animate-fade-in-up">
          <h2 className="text-headline-md font-heading text-on-primary mb-4">
            The Botanical Epistle
          </h2>
          <p className="text-label-sm font-body font-semibold uppercase tracking-widest mb-6 opacity-70">
            A LETTER FROM NATURE
          </p>
          <p className="text-body-md font-body opacity-70 mb-8 max-w-xs">
            We don&apos;t just sell plants. We share their stories and help nature deliver its message.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="w-10 h-10 border border-on-primary/20 flex items-center justify-center hover:bg-on-primary hover:text-primary transition-colors social-link"
                aria-label={social.label}
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  {social.icon}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="col-span-1 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <h3 className="text-label-md font-body font-semibold uppercase tracking-widest mb-6 font-bold">
            Quick Links
          </h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-on-primary/70 hover:text-tertiary-fixed-dim transition-colors text-body-md font-body footer-link"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-1 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          <h3 className="text-label-md font-body font-semibold uppercase tracking-widest mb-6 font-bold">
            Customer Service
          </h3>
          <ul className="space-y-3">
            {customerService.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-on-primary/70 hover:text-tertiary-fixed-dim transition-colors text-body-md font-body footer-link"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-1 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
          <h3 className="text-label-md font-body font-semibold uppercase tracking-widest mb-6 font-bold">
            Let&apos;s Stay Connected
          </h3>
          <p className="text-body-md font-body opacity-70 mb-6">
            Be the first to know about new plants, stories & offers.
          </p>
          <form className="relative" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              className="newsletter-input w-full bg-on-primary/5 border-b border-on-primary/20 py-4 px-2 text-on-primary placeholder:text-on-primary/30 focus:border-on-primary transition-colors"
              placeholder="Your email address"
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              className="absolute right-0 top-1/2 -translate-y-1/2 text-on-primary hover:text-tertiary-fixed-dim transition-colors"
              aria-label="Subscribe to newsletter"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_right_alt
              </span>
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-on-primary/10 py-10 px-margin-desktop text-center">
        <p className="text-label-sm font-body font-semibold opacity-50">
          &copy; 2024 The Botanical Epistle. All rights reserved.
        </p>
      </div>
    </footer>
  );
}