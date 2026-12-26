"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./UI/SectionHeading";
import { FaQuoteLeft } from "react-icons/fa";

const items = [
  {
    id: 1,
    message:
      "Hillside Shipping Services handles all our FedEx, UPS, and DHL shipments plus our business cards and marketing prints. Fast, reliable, and always professional.",
    name: "Sarah Jenkins",
    title: "CEO, Jenkins Enterprises",
  },
  {
    id: 2,
    message:
      "From online notary and passport services to 3PL warehouse support, their team takes care of everything under one roof. Highly recommend their dedicated support!",
    name: "Mark Thompson",
    title: "Operations Lead, ScaleUp Inc.",
  },
];

export default function Testimonial() {
  return (
    <section
      id="testimonials"
      className="bg-slate-50 w-full relative z-10 py-14 sm:py-20 border-t border-slate-200/70"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
            Trusted Locally
          </span>
          <SectionHeading title="Client Testimonials" className="mb-3 text-[#162d59]" />
          <div className="w-16 h-1 bg-orange-500 mx-auto mb-4 rounded-full" />
          <p className="text-base md:text-lg text-slate-600">
            Hear from our happy clients about their experiences growing their
            businesses with us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-left border border-slate-200 border-t-4 border-t-[#162d59] shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div>
                <FaQuoteLeft className="text-orange-500/30 text-3xl mb-4" />
                <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-8">
                  &ldquo;{item.message}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#162d59] to-orange-500">
                  <div className="rounded-full bg-[#162d59] h-12 w-12 flex items-center justify-center text-white font-bold text-sm">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>

                <div>
                  <h3 className="text-slate-900 font-bold text-base">
                    {item.name}
                  </h3>
                  {item.title && (
                    <p className="text-slate-500 text-xs font-medium">
                      {item.title}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
