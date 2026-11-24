"use client";

import React, { useState } from "react";
import { FiCheck, FiSend, FiMail } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { portfolio } from "@/data/portfolio";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);

    const subject = encodeURIComponent(
      `Project Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nProject Details:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }, 400);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6 sm:p-8 backdrop-blur-sm">
      {submitted ? (
        <div className="py-12 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white mb-2">
            <FiCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <h4 className="text-xl font-semibold text-white">
            Email Draft Prepared!
          </h4>
          <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
            Your mail client was opened with your message. You can also write to me directly at{" "}
            <a
              href={`mailto:${portfolio.contact.email}`}
              className="text-white underline underline-offset-4 hover:text-zinc-300"
            >
              {portfolio.contact.email}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-mono text-zinc-400 underline hover:text-white cursor-pointer pt-2"
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="block text-xs font-mono tracking-wider text-zinc-400 uppercase"
            >
              Your Name / Organization
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Your name or company"
              className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-xs font-mono tracking-wider text-zinc-400 uppercase"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="you@company.com"
              className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="block text-xs font-mono tracking-wider text-zinc-400 uppercase"
            >
              Project Details &amp; Timeline
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, message: e.target.value }))
              }
              placeholder="Describe your project goals, scope, and target launch timeline..."
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-colors resize-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={loading}
            className="w-full gap-2 font-semibold"
          >
            <span>{loading ? "Preparing Draft..." : "Send Message via Email"}</span>
            <FiSend className="w-4 h-4" aria-hidden="true" />
          </Button>
        </form>
      )}
    </div>
  );
}

