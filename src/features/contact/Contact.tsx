"use client";

import React, { useState } from "react";
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiInstagram, FiMail } from "react-icons/fi";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";
import { TextReveal, FadeUp, ScaleReveal } from "@/components/ui/Motion";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  email: FiMail,
  mail: FiMail,
};

export function Contact() {
  const { contact, socials } = portfolio;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="relative z-10 w-full py-24 sm:py-32 bg-[#09090b] border-t border-white/10 text-white"
    >
      <Container size="xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <FadeUp delay={0.05} className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                04 / Get In Touch
              </span>
              <span className="w-8 h-px bg-white/30" />
            </FadeUp>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              <TextReveal delay={0.1} className="block">{contact.heading}</TextReveal>
            </h2>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Info & Copy Pill */}
          <FadeUp delay={0.15} className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                {contact.description}
              </p>

              {/* Interactive Copy Email Pill */}
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-wider text-zinc-400 uppercase block">
                  Direct Inbox
                </span>
                <div className="flex items-center gap-3 flex-wrap">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-lg sm:text-xl font-semibold text-white hover:text-zinc-300 transition-colors underline underline-offset-4"
                  >
                    {contact.email}
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-xs font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
                    aria-label="Copy email address to clipboard"
                  >
                    {copied ? (
                      <>
                        <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <FiCopy className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Location & Socials */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="text-xs font-mono text-zinc-400 space-y-1">
                <div>LOCATION: {contact.location}</div>
                <div>TIMEZONE: {contact.timezone}</div>
              </div>

              <div className="flex items-center gap-3 flex-wrap pt-2">
                {socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.name.toLowerCase()] || FiMail;
                  const isMail = social.url.startsWith("mailto:");
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noopener noreferrer"}
                      aria-label={social.name}
                      title={social.name}
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/15 hover:border-white/30 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeUp>

          {/* Right Column: Contact Form */}
          <ScaleReveal delay={0.2} className="lg:col-span-7">
            <ContactForm />
          </ScaleReveal>
        </div>
      </Container>
    </section>
  );
}

export default Contact;

