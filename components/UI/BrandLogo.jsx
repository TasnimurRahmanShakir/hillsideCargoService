import React from "react";
import { cn } from "@/lib/utils";

export default function BrandLogo({ variant = "dark", className }) {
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
          fill="#162d59"
        />
        {/* Hillside Curve */}
        <path
          d="M6 28C11 20 17 18 23 22C27 24.5 30.5 22 34 17"
          stroke={isDark ? "#FFFFFF" : "#f97316"}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Shipping Box / Upward Arrow */}
        <path
          d="M15 16L20 10L25 16"
          stroke="#f97316"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 10V21"
          stroke="#f97316"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-extrabold tracking-tight",
            isDark ? "text-white" : "text-[#162d59]"
          )}
        >
          Hillside
        </span>
        <span
          className={cn(
            "text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5",
            isDark ? "text-orange-400" : "text-orange-500"
          )}
        >
          Shipping Services
        </span>
      </div>
    </div>
  );
}
