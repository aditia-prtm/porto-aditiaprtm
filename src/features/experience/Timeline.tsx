import React from "react";
import { portfolio } from "@/data/portfolio";
import { FadeUp } from "@/components/ui/Motion";

export function Timeline() {
  const { experience } = portfolio;

  return (
    <div className="relative border-l border-white/10 pl-6 sm:pl-10 space-y-12">
      {experience.map((item, index) => (
        <FadeUp
          key={`${item.company}-${index}`}
          delay={index * 0.12}
          className="relative group"
        >
          {/* Timeline node marker */}
          <div
            className="absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-zinc-500 group-hover:border-white group-hover:bg-white transition-colors"
            aria-hidden="true"
          />

          {/* Card / Content */}
          <div className="rounded-2xl border border-white/10 bg-zinc-900/30 p-6 sm:p-8 hover:border-white/20 hover:bg-zinc-900/50 transition-all duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <h4 className="text-xl font-semibold text-white tracking-tight">
                {item.role}{" "}
                <span className="text-zinc-400 font-normal">
                  @ {item.company}
                </span>
              </h4>
              <span className="text-xs font-mono text-zinc-400 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
                {item.period} · {item.location}
              </span>
            </div>

            {/* Summary */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
              {item.summary}
            </p>

            {/* Highlights */}
            <div className="pt-4 border-t border-white/10">
              <div className="text-[11px] font-medium tracking-widest text-zinc-400 uppercase mb-3">
                Key Contributions &amp; Achievements
              </div>
              <ul className="space-y-2">
                {item.highlights.map((highlight, hIdx) => (
                  <li
                    key={hIdx}
                    className="text-xs sm:text-sm text-zinc-400 flex items-start gap-2.5 leading-relaxed"
                  >
                    <span className="text-zinc-400 select-none mt-0.5">&bull;</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>
      ))}
    </div>
  );
}

export default Timeline;
