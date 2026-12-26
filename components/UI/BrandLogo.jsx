import React from "react";
import { cn } from "@/lib/utils";

export default function BrandLogo({ variant = "light", className }) {
  const isDark = variant === "dark";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      {/* Geometric Hillside + Parcel/Arrow Emblem */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={isDark ? "#0D9488" : "#0F172A"}
        />
        {/* Hillside Curve */}
        <path
          d="M6 28C11 20 17 18 23 22C27 24.5 30.5 22 34 17"
          stroke={isDark ? "#FFFFFF" : "#14B8A6"}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Shipping Box / Upward Arrow */}
        <path
          d="M15 16L20 10L25 16"
          stroke="#F59E0B"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 10V21"
          stroke="#F59E0B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-extrabold tracking-tight",
            isDark ? "text-white" : "text-slate-900"
          )}
        >
          Hillside
        </span>
        <span
          className={cn(
            "text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5",
            isDark ? "text-teal-400" : "text-teal-700"
          )}
        >
          Shipping Services
        </span>
      </div>
    </div>
  );
}
