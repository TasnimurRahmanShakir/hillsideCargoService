import React from "react";
import Icon from "./Icons";
import { cn } from "@/lib/utils";

export default function WorksCard({ title, desc }) {
  return (
    <>
      <div className="p-3.5 rounded-xl mb-5 bg-blue-50 text-[#162d59]">
        <Icon name="Done" className="h-8 w-8" />
      </div>

      <h3 className="text-2xl font-bold mb-3 tracking-tight text-slate-900">
        {title}
      </h3>

      <p className="text-base leading-relaxed text-slate-600">
        {desc}
      </p>
    </>
  );
}
