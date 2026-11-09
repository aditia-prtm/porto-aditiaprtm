"use client";

import React, { useState } from "react";
import Link from "next/link";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full px-6 sm:px-12 py-6 sm:py-8 flex items-center justify-between pointer-events-auto">
      {/* Logo / Monogram */}
      <div className="flex items-center">
        <Link
          href="/"
          className="group flex items-center gap-1.5 text-2xl font-bold tracking-tight text-white hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
          aria-label="Aditia Pratama - Home"
        >
          <span className="font-sans font-semibold tracking-tighter text-2xl">
            A<span className="text-zinc-500">.</span>
          </span>
        </Link>
      </div>

      {/* Centered Desktop Navigation */}
      <nav
        aria-label="Main Navigation"
        className="hidden md:flex items-center gap-8 lg:gap-10 absolute left-1/2 -translate-x-1/2"
      >
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full px-2 py-1"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Right Accent (Minimal status indicator / reference line) */}
      <div className="flex items-center gap-3">
        {/* Editorial dash line matching reference top-right */}
        <div
          className="w-7 h-[2px] bg-white/70 tracking-widest"
          aria-hidden="true"
        />

        {/* Mobile menu toggle button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded p-1"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <span
            className={`block h-[2px] w-5 bg-white transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-[5px]" : "-translate-y-1"
            }`}
          />
          <span
            className={`block h-[2px] w-5 bg-white transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-[1px]" : "translate-y-1"
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-4 top-20 z-50 p-6 rounded-2xl bg-zinc-950/95 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-200 hover:text-white py-2 px-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
