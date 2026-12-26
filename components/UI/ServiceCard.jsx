"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { IoCheckmarkCircle, IoArrowForward } from "react-icons/io5";

export default function ServiceCard({
  id,
  items,
  align,
  image,
  header = null,
}) {
  return (
    <section id={id} className="w-full px-3 sm:px-4 py-5 sm:py-7 scroll-mt-24 bg-slate-50">
      <div className="container mx-auto">
        {header && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto pt-6 sm:pt-8 pb-8 sm:pb-10"
          >
            <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              What We Offer
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#162d59] tracking-tight">
              Our Services
            </h1>
            <div className="w-16 h-1 bg-orange-500 mx-auto mt-3 rounded-full" />
          </motion.div>
        )}

        {/* Classic Corporate Editorial Card (Dark Text Half + Clean Light Image Half) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
          <div
            className={cn(
              "flex flex-col md:flex-row items-stretch",
              align
            )}
          >
            {/* Dark Brand Navy Text Half */}
            <div className="w-full md:w-1/2 bg-[#0f1d3a] text-white p-6 sm:p-8 md:p-10 flex flex-col justify-center space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-slate-800 pb-6 last:border-0 last:pb-0"
                >
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#162d59] border border-slate-700/80 text-white text-xs font-bold tracking-wider uppercase mb-3">
                    <span className="text-orange-400">0{item.id}</span>
                    <span>Service</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-2">
                    {item.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed mb-5">
                    {item.desc}
                  </p>

                  <ul className="divide-y divide-slate-800/80 border-t border-slate-800">
                    {item.services.map((service) => (
                      <li
                        key={service.id}
                        className="flex items-center gap-3 py-3 first:pt-3.5"
                      >
                        <IoCheckmarkCircle
                          className="text-orange-400 shrink-0"
                          size={20}
                        />
                        <span className="text-sm sm:text-[15px] font-semibold text-slate-100 leading-snug">
                          {service.heading}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors group/link"
                    >
                      Request a Quote
                      <IoArrowForward className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Clean Light Visual Image Half */}
            <div className="w-full md:w-1/2 bg-white p-5 sm:p-8 md:p-10 flex items-center justify-center">
              <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/10] sm:aspect-[4/3] bg-slate-100 group">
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
