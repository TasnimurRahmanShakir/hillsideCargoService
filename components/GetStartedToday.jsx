"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function GetStartedToday({
  title,
  desc,
  buttonText,
  buttonLink,
}) {
  const sectionTitle = title || "Get Started Today!";
  const sectionDesc =
    desc ||
    "Ready to take your business to the next level? Let us handle the logistics so you can focus on growing your brand. Contact us today for a free consultation or quote!";
  const btnText = buttonText || "Contact Us";

  return (
    <section className="w-full relative z-10 bg-white py-12 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#0b1528] via-[#162d59] to-[#0b1528] p-6 sm:p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 shadow-xl border border-slate-800"
        >
          <div className="text-white max-w-2xl text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
              {sectionTitle}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-100 leading-relaxed">
              {sectionDesc}
            </p>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            <Link
              href={buttonLink || "/contact"}
              className="w-full sm:w-auto inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white text-base md:text-lg font-bold py-3.5 px-9 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/25 hover:-translate-y-0.5"
            >
              {btnText}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
