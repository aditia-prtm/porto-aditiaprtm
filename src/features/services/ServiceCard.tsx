import React from "react";
import type { Service } from "@/types";
import { StaggerItem } from "@/components/ui/Motion";

export interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <StaggerItem className="h-full">
      <div className="group relative flex flex-col justify-between h-full rounded-2xl border border-white/10 bg-zinc-900/30 p-8 hover:border-white/30 hover:bg-zinc-900/60 transition-all duration-300">
        <div>
          {/* Index marker */}
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-6">
            <span>SERVICE // {service.index}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/40 group-hover:bg-white transition-colors" />
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-4 group-hover:text-white transition-colors">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-zinc-400 leading-relaxed mb-8">
            {service.description}
          </p>
        </div>

        {/* Deliverables Checklist */}
        <div className="pt-6 border-t border-white/10">
          <div className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase mb-3">
            Key Deliverables
          </div>
          <ul className="space-y-2">
            {service.deliverables.map((item, i) => (
              <li
                key={i}
                className="text-xs text-zinc-300 flex items-start gap-2.5 leading-snug"
              >
                <svg
                  className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5 group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </StaggerItem>
  );
}

export default ServiceCard;
