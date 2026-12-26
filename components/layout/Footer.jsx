"use client";
import React from "react";
import ContactLabel from "../UI/ContactLabel";
import { FaHome, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const linkHoverClasses =
    "block transition-all duration-200 text-slate-300 hover:text-orange-400 hover:translate-x-1";

  const footerLinks = [
    { title: "About Us", link: "/about" },
    { title: "Privacy Policy", link: "/privacy-policy" },
    { title: "Terms & Conditions", link: "/terms-conditions" },
    { title: "Refund & Returns Policy", link: "/refund-return-policy" },
    { title: "Reviews & Testimonials", link: "/#testimonials" },
  ];

  return (
    <footer className="bg-[#0b1528] relative z-10 text-slate-300 text-sm border-t-4 border-orange-500 pb-20 lg:pb-0">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Contact */}
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-block bg-white px-4 py-2.5 rounded-xl shadow-xs"
            >
              <Image
                src="/logo.png"
                alt="Hillside Shipping Services"
                width={200}
                height={33}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed">
              Your one-stop authorized shipping, print, notary, and 3PL
              warehouse hub in Jamaica, NY.
            </p>

            {/* Address */}
            <div className="pt-1">
              <ContactLabel icon={<FaHome />} text="Address" />
              <div className="pl-1 mt-1.5 leading-relaxed text-slate-300">
                <p className="font-semibold text-white">
                  Hillside Shipping Services
                </p>
                <p>184-04 Hillside Ave,</p>
                <p>Jamaica, NY 11432</p>
              </div>
            </div>
          </div>

          {/* Column 2: Direct Contact */}
          <div className="space-y-5">
            <h3 className="text-white font-bold uppercase tracking-wider text-xs relative inline-block after:content-[''] after:block after:w-8 after:h-0.5 after:bg-orange-500 after:mt-2">
              Direct Contact
            </h3>

            {/* Hotline */}
            <div>
              <Link
                href="https://wa.me/+19296096538"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <ContactLabel icon={<FaPhoneAlt />} text="Hotline" />
                <p className="pl-1 mt-1 text-slate-300 group-hover:text-orange-400 transition-colors">
                  +1 929-609-6538
                </p>
              </Link>
            </div>

            {/* Email */}
            <div>
              <ContactLabel icon={<FaEnvelope />} text="Email" />
              <div className="pl-1 mt-1 space-y-1">
                <a
                  href="mailto:info@hillsideshippingservices.com"
                  className="block text-slate-300 hover:text-orange-400 transition-colors"
                >
                  info@hillsideshippingservices.com
                </a>
                <a
                  href="mailto:support@hillsideshippingservices.com"
                  className="block text-slate-300 hover:text-orange-400 transition-colors"
                >
                  support@hillsideshippingservices.com
                </a>
              </div>
            </div>

            {/* Open Time */}
            <div>
              <ContactLabel icon={<FaClock />} text="Open Time" />
              <p className="pl-1 mt-1 text-slate-300">
                Sunday – Saturday (9AM – 9 PM)
              </p>
            </div>
          </div>

          {/* Column 3: Payment & Branch */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-bold uppercase tracking-wider text-xs relative inline-block after:content-[''] after:block after:w-8 after:h-0.5 after:bg-orange-500 after:mt-2 mb-4">
                Payment Details
              </h3>
              <Link href="/payment" className={linkHoverClasses}>
                USA Bank Details
              </Link>
            </div>

            <div>
              <h3 className="text-white font-bold uppercase tracking-wider text-xs relative inline-block after:content-[''] after:block after:w-8 after:h-0.5 after:bg-orange-500 after:mt-2 mb-4">
                Our Stores
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/services/warehouse-support#jamaica-1"
                    className={linkHoverClasses}
                  >
                    Jamaica Branch
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Useful Links */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-xs relative inline-block after:content-[''] after:block after:w-8 after:h-0.5 after:bg-orange-500 after:mt-2 mb-5">
              Useful Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((item) => (
                <li key={item.title}>
                  <Link href={item.link} className={linkHoverClasses}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#070e1b] text-slate-400 py-5 border-t border-slate-800/80">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>
            Copyright © 2026 • Hillside Shipping Services • All Rights Reserved
          </p>
          <p>
            Website Design, Development & SEO Consulting Services by{" "}
            <a href="#" className="text-orange-400 hover:underline font-medium">
              Jolforing
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
