import React from "react";
import Icon from "./Icons";
import { cn } from "@/lib/utils";

export default function WorksCard({ title, desc, dark = false }) {
  return (
    <>
      <div
        className={cn(
          "p-3.5 rounded-xl mb-5",
          dark ? "bg-orange-500/15 text-orange-400" : "bg-blue-50 text-[#162d59]"
        )}
      >
        <Icon name="Done" className="h-8 w-8" />
      </div>

      <h3
        className={cn(
          "text-2xl font-bold mb-3 tracking-tight",
          dark ? "text-white" : "text-slate-900"
        )}
      >
        {title}
      </h3>

      <p
        className={cn(
          "text-base leading-relaxed",
          dark ? "text-slate-300" : "text-slate-600"
        )}
      >
        {desc}
      </p>
    </>
  );
}
