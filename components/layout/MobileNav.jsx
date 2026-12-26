"use client";

import React, { useState } from "react";
import {
  IoHomeOutline,
  IoPersonOutline,
  IoCartOutline,
  IoCallOutline,
  IoMenuOutline,
} from "react-icons/io5";
import Link from "next/link";

import MobileMenu from "./MobileMenu";
import { useCartData } from "@/lib/hooks/useCartData";

export default function MobileNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCartData();
  const onClose = () => setMenuOpen(false);

  return (
    <>
      {/* Bottom nav bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] pb-safe">
        <div className="flex items-center justify-around py-2.5 max-w-md mx-auto px-2">
          <Link
            href="/"
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[44px] gap-1 text-slate-500 hover:text-orange-500 active:scale-95 transition-all"
          >
            <IoHomeOutline size={22} />
            <span className="text-[10px] font-medium">Home</span>
          </Link>

          <Link
            href="/services"
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[44px] gap-1 text-slate-500 hover:text-orange-500 active:scale-95 transition-all"
          >
            <IoPersonOutline size={22} />
            <span className="text-[10px] font-medium">Services</span>
          </Link>

          {/* Floating Action Button (Hamburger) */}
          <div className="relative -top-5">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex items-center justify-center w-14 h-14 bg-orange-500 rounded-full shadow-lg shadow-orange-200 hover:scale-105 active:scale-95 transition-transform border-4 border-white"
            >
              <IoMenuOutline size={28} className="text-white" />
            </button>
          </div>

          <Link
            href="/cart"
            className="relative flex flex-col items-center justify-center min-w-[48px] min-h-[44px] gap-1 text-slate-500 hover:text-orange-500 active:scale-95 transition-all cursor-pointer"
          >
            <div className="relative">
              <IoCartOutline size={24} />
              <span className="absolute -top-1 -right-2 w-4 h-4 flex items-center justify-center text-white text-[10px] font-bold bg-orange-500 rounded-full">
                {cartCount}
              </span>
            </div>
            <span className="text-[10px] font-medium">Cart</span>
          </Link>

          <a
            href="https://wa.me/+19296096538"
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[44px] gap-1 text-slate-500 hover:text-orange-500 active:scale-95 transition-all"
          >
            <IoCallOutline size={22} />
            <span className="text-[10px] font-medium">Call</span>
          </a>
        </div>
      </div>

      {/* The Slide-out Drawer */}
      <MobileMenu open={menuOpen} close={onClose} />
    </>
  );
}
