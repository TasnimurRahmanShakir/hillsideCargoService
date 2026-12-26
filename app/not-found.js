"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoArrowBack, IoHome } from "react-icons/io5";

export default function NotFound() {
  const pathname = usePathname();

  let title = "Page Not Found";
  let description =
    "The page you are looking for might have been moved or deleted.";

  if (pathname.includes("/services/")) {
    title = "Service Not Found";
    description =
      "We could not find the specific service details you requested. Please check the URL or view our available services.";
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-center px-4 font-sans">
      {/* Brand Name */}
      <div className="mb-8">
        <Link href="/">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Hillside <span className="text-orange-500">Shipping Services</span>
          </span>
        </Link>
      </div>

      {/* Visual Error */}
      <div className="relative mb-4">
        <h1 className="text-[10rem] font-black text-slate-200 leading-none select-none">
          404
        </h1>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            {title}
          </h2>
        </div>
      </div>

      <p className="text-slate-600 max-w-md mx-auto mb-10 text-lg leading-relaxed">
        {description}
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <button
          onClick={() => window.history.back()}
          className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold hover:bg-slate-100 transition-all"
        >
          <IoArrowBack size={18} />
          Go Back
        </button>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-[#162d59] text-white font-bold shadow-lg shadow-blue-950/20 hover:bg-[#0f2042] transition-all"
        >
          <IoHome size={18} />
          Back to Home
        </Link>
      </div>

      {/* Footer Line */}
      <div className="fixed bottom-0 w-full h-1.5 bg-gradient-to-r from-[#0f1d3a] via-[#162d59] to-orange-500"></div>
    </div>
  );
}
