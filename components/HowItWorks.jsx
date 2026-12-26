"use client";

import React from "react";
import WorksCard from "./UI/WorksCard";
import { howItWorks } from "@/Constants/HowItWorks";
import { motion } from "framer-motion";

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
          className={`grid grid-cols-1 ${
            data.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          } gap-5 sm:gap-6 lg:gap-8 w-full`}
        >
          {data.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group relative bg-white border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 rounded-xl p-6 sm:p-8 flex flex-col items-start text-left h-full shadow-sm hover:shadow-md transition-all duration-300"
            >
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#162d59] text-white text-xs font-mono font-bold uppercase tracking-widest mb-4 group-hover:bg-orange-500 transition-colors">
                Step 0{index + 1}
              </span>
              <WorksCard title={item.title} desc={item.desc} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
