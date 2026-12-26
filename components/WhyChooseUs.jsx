"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Icon from "./UI/Icons";

const items = [
  {
    id: 1,
    title: "Experienced Team",
    desc: "Expertise in FedEx, UPS & DHL shipping, print production, notary, and 3PL logistics.",
  },
  {
    id: 2,
    title: "Cost-Effective Solutions",
    desc: "Save money with our competitive pricing.",
  },
  {
    id: 3,
    title: "Scalable Services",
    desc: "Grow your business without worrying about logistics.",
  },
  {
    id: 4,
    title: "Customer-Centric Approach",
    desc: "Dedicated support tailored to your needs.",
  },
  {
    id: 5,
    title: "State-of-the-Art Facilities",
    desc: "Secure, modern warehouses with advanced technology.",
  },
];

export default function WhyChooseUs({ itemsProps, title, image }) {
  const data = itemsProps || items;
  const sectionTitle = title || "Why Choose Us?";
  const sectionImage = image || "/images/why-choose-us-modern.jpg";

  return (
    <section className="bg-white relative z-10 py-14 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
            The Hillside Advantage
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#162d59] tracking-tight">
            {sectionTitle}
          </h2>
          <div className="w-16 h-1 bg-orange-500 mt-3 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group p-5 rounded-xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#162d59] hover:bg-white hover:shadow-md hover:border-l-orange-500 transition-all duration-300"
              >
                <div className="h-10 w-10 rounded-lg bg-[#162d59] text-orange-400 flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Icon name="Done" className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-[#162d59] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <Image
                src={sectionImage}
                alt={sectionTitle}
                width={600}
                height={800}
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
