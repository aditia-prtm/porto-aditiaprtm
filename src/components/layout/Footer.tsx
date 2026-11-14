"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/Motion";

export function Footer() {
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Jakarta is UTC+7
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTimeString(`${formatted} WIB (GMT+7)`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 w-full bg-zinc-950 border-t border-white/10 text-white py-16 sm:py-20">
      <Container size="lg">
        <FadeUp delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            {/* Col 1: Brand & Bio */}
            <div className="md:col-span-5 space-y-4">
              <Link
                href="/"
                className="inline-block text-2xl font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                aria-label="Back to home"
              >
                <span className="font-sans font-semibold tracking-tighter text-2xl">
                  A<span className="text-zinc-500">.</span>
                </span>
              </Link>
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                {portfolio.profile.bio}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-mono text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>{portfolio.profile.location}</span>
                {timeString && <span className="text-zinc-400">· {timeString}</span>}
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="md:col-span-3 space-y-3">
              <div className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                Navigation
              </div>
              <ul className="space-y-2">
                {portfolio.navigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Socials & Connect */}
            <div className="md:col-span-4 space-y-3">
              <div className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                Connect
              </div>
              <ul className="space-y-2">
                {portfolio.socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                    >
                      <span>{social.name}</span>
                      <span className="text-zinc-400 text-xs font-mono">
                        {social.handle}
                      </span>
                      <svg
                        className="w-3 h-3 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17L17 7M17 7H9M17 7V15"
                        />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div>
            © 2026 {portfolio.profile.name}. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-2 py-1"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </button>
        </div>
      </Container>
    </footer>
  );
}

