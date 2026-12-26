"use client";

import React from "react";
import { howItWorks } from "@/Constants/HowItWorks";
import { motion } from "framer-motion";
import {
  IoChatbubbleEllipsesOutline,
  IoCubeOutline,
  IoPaperPlaneOutline,
  IoHeadsetOutline,
} from "react-icons/io5";

const stepIcons = [
  IoChatbubbleEllipsesOutline,
  IoCubeOutline,
  IoPaperPlaneOutline,
  IoHeadsetOutline,
];

export default function HowItWorks({ items, title }) {
  const data = items || howItWorks;
  const sectionTitle = title || "How It Works";

  return (
    <section className="bg-[#f4f7fb] py-14 sm:py-20 relative z-10 overflow-hidden border-y border-slate-200/80">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
            Simple Process
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#162d59] tracking-tight">
            {sectionTitle}
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto mt-3 rounded-full" />
        </motion.div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            data.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          } gap-5 lg:gap-6 w-full`}
        >
          {data.map((item, index) => {
            const StepIcon = stepIcons[index % stepIcons.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative bg-white border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 rounded-xl p-6 flex flex-col items-start text-left h-full shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between w-full mb-5">
                  <div className="h-11 w-11 rounded-lg bg-blue-50 border border-blue-100 text-[#162d59] flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-colors">
                    <StepIcon size={22} />
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-[#162d59] text-xs font-mono font-bold uppercase tracking-wider group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                    Step 0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-2 tracking-tight text-[#162d59]">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
