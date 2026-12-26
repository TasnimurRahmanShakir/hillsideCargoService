"use client";
import React, { useState } from "react";
import {
  IoSearch,
  IoCartOutline,
  IoChevronDown,
  IoCallOutline,
  IoLocationOutline,
  IoTimeOutline,
} from "react-icons/io5";
import { NAV_LINKS } from "@/Constants/NavItems";
import MobileNav from "./MobileNav";
import Link from "next/link";
import Image from "next/image";
import { useCartData } from "@/lib/hooks/useCartData";

export default function Navbar() {
  const { cartCount } = useCartData();
  const [isServiceOpen, setIsServiceOpen] = useState(false);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="hidden md:block bg-[#162d59] text-slate-100 text-xs border-b border-slate-800/30">
        <div className="container mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <IoLocationOutline className="text-orange-400" size={14} />
              106-38 Guy R Brewer Blvd, Queens, NY, United States
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IoTimeOutline className="text-orange-400" size={14} />
              Sun – Sat: 9:00 AM – 9:00 PM
            </span>
          </div>
          <a
            href="tel:+19296096538"
            className="inline-flex items-center gap-1.5 text-orange-400 hover:text-orange-300 font-semibold transition-colors"
          >
            <IoCallOutline size={14} />
            +1 929-609-6538
          </a>
        </div>
      </div>

      {/* --- MAIN TOP NAVBAR --- */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs font-sans">
        <div className="container mx-auto sm:px-6 px-3">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* 1. BRAND LOGO */}
            <Link
              href="/"
              className="flex items-center shrink-0"
            >
              <Image
                src="/logo.png"
                alt="Hillside Shipping Services"
                width={220}
                height={36}
                className="h-8 sm:h-11 w-auto object-contain"
                priority
              />
            </Link>

            {/* 2. DESKTOP NAVIGATION */}
            <div className="hidden lg:flex items-center space-x-1 px-2">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.name}
                  className="relative group h-full flex items-center"
                >
                  {link.isDropdown ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setIsServiceOpen(true)}
                      onMouseLeave={() => setIsServiceOpen(false)}
                    >
                      <button className="flex items-center gap-1 px-3.5 py-2 rounded-lg text-slate-700 hover:text-[#162d59] hover:bg-orange-50/70 font-semibold text-sm transition-colors">
                        {link.name}
                        <IoChevronDown
                          className={`transition-transform duration-200 ${
                            isServiceOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Dropdown */}
                      <div
                        className={`absolute top-full left-0 mt-1 w-68 bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden transition-all duration-200 transform z-50 p-1.5 ${
                          isServiceOpen
                            ? "opacity-100 translate-y-0 visible"
                            : "opacity-0 translate-y-2 invisible"
                        }`}
                      >
                        {link.subItems.map((sub, index) => (
                          <Link
                            key={sub.id + index}
                            href={sub.href}
                            className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className="px-3.5 py-2 rounded-lg text-slate-700 hover:text-[#162d59] hover:bg-orange-50/70 font-semibold text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* 3. UTILITIES (Search, Cart, CTA) */}
            <div className="flex items-center gap-2.5">
              <div className="hidden sm:flex items-center bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-orange-500/25 focus-within:border-orange-500 transition-all">
                <IoSearch className="text-slate-400 text-base" />
                <input
                  type="text"
                  placeholder="Search services..."
                  className="bg-transparent border-none outline-none text-sm ml-2 w-24 md:w-32 focus:w-44 transition-all placeholder-slate-400 text-slate-700"
                />
              </div>

              <Link
                href="/contact"
                className="lg:hidden px-3.5 py-2 rounded-lg bg-[#162d59] hover:bg-[#0f2042] text-white text-xs font-semibold transition-colors shadow-xs"
              >
                Get Quote
              </Link>

              <div className="hidden lg:flex items-center gap-2">
                <Link
                  href="/cart"
                  className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-700 transition-colors relative border border-transparent hover:border-slate-200"
                  aria-label="Shopping Cart"
                >
                  <IoCartOutline size={22} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-xs">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/contact"
                  className="px-4 py-2.5 rounded-xl bg-[#162d59] hover:bg-[#0f2042] text-white text-sm font-semibold transition-colors shadow-xs"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="lg:hidden">
        <MobileNav />
      </div>
    </>
  );
}
