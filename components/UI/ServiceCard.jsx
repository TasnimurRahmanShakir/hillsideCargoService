"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { IoCheckmarkCircle } from "react-icons/io5";

export default function ServiceCard({
  id,
  items,
  align,
  image,
  header = null,
}) {
  return (
    <section id={id} className="w-full px-4 py-6 scroll-mt-24 bg-slate-50">
      <div className="container mx-auto">
        {header && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto pt-8 pb-10"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              What We Offer
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Services
            </h1>
          </motion.div>
        )}

        {/* Modular Elevated Card with subtle fade-in */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-orange-200 transition-all duration-300 p-5 sm:p-8 md:p-10"
        >
          <div
            className={cn(
              "flex flex-col md:flex-row gap-8 lg:gap-12 items-center justify-between",
              align
            )}
          >
            {/* Text Content */}
            <div className="w-full md:w-1/2 space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-slate-100 pb-6 last:border-0 last:pb-0"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 text-[#162d59] text-xs font-bold mb-3">
                    Service 0{item.id}
                  </div>

                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#162d59] tracking-tight mb-2">
                    {item.title}
                  </h2>

                  <p className="text-base md:text-lg text-slate-600 pb-4 leading-relaxed">
                    {item.desc}
                  </p>

                  <ul className="space-y-2.5">
                    {item.services.map((service) => (
                      <li
                        key={service.id}
                        className="flex items-start gap-2.5 text-slate-700 text-sm md:text-base"
                      >
                        <IoCheckmarkCircle
                          className="text-orange-500 shrink-0 mt-1"
                          size={18}
                        />
                        <span>
                          <span className="font-bold text-slate-900">
                            {service.heading}:
                          </span>{" "}
                          {service.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Visual Image */}
            <div className="w-full md:w-1/2">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm aspect-[4/3] bg-slate-100 group">
                <Image
                  src={image}
                  alt={items[0].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
