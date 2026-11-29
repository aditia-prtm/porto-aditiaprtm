"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { FiArrowUpRight, FiArrowUp } from "react-icons/fi";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { FadeUp, HairlineDivider } from "@/components/ui/Motion";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";

export function Footer() {
  const [timeString, setTimeString] = useState<string>("");
  const lenis = useLenis();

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
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 w-full bg-zinc-950 text-white py-16 sm:py-20">
      <HairlineDivider className="absolute top-0 left-0 right-0" />
      <Container size="full">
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
            </div>

            {/* Col 2: Navigation Links */}
            <div className="md:col-span-3 space-y-3">
              <div className="text-xs tracking-widest text-zinc-400 uppercase font-medium">
                Navigation
              </div>
              <ul className="space-y-2">
                {portfolio.navigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="editorial-link text-sm text-zinc-400 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Socials & Connect */}
            <div className="md:col-span-4 space-y-3">
              <div className="text-xs tracking-widest text-zinc-400 uppercase font-medium">
                Connect
              </div>
              <ul className="space-y-2">
                {portfolio.socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                      rel={social.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="editorial-link text-sm text-zinc-400 hover:text-white transition-colors gap-1.5 group"
                    >
                      <span>{social.name}</span>
                      <span className="text-zinc-500 text-xs">
                        {social.handle}
                      </span>
                      <FiArrowUpRight
                        className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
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
            <FiArrowUp
              className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Oversized Velocity-Reactive Looping Wordmark */}
        <div
          aria-hidden="true"
          className="mt-12 sm:mt-16 pt-6 border-t border-white/5 select-none"
        >
          <VelocityMarquee baseVelocity={-2.0} skewDeg={2.5} className="py-2">
            <div className="flex items-center gap-8 sm:gap-14 pr-8 sm:pr-14">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="text-[11.5vw] sm:text-[10.5vw] font-bold tracking-tighter leading-[0.85] text-white/[0.06] hover:text-white/[0.11] transition-colors duration-500 uppercase whitespace-nowrap"
                >
                  {portfolio.profile.name}
                </span>
              ))}
            </div>
          </VelocityMarquee>
        </div>
      </Container>
    </footer>
  );
}

