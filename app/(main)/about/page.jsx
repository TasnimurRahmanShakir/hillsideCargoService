import React from "react";
import Link from "next/link";
import {
  IoCheckmarkCircle,
  IoCubeOutline,
  IoRocketOutline,
  IoStorefrontOutline,
  IoArrowForward,
} from "react-icons/io5";

export const metadata = {
  title: "About Us | Hillside Shipping Services",
  description:
    "About Hillside Shipping Services — FedEx, UPS & DHL shipping, packing supplies, print & design, passport & online notary, and 3PL warehouse support.",
};

export default function AboutUs() {
  const operations = [
    {
      title: "Delivery",
      desc: "Timely, secure domestic and international shipping services via FedEx, UPS, and DHL.",
      icon: IoRocketOutline,
    },
    {
      title: "Pick-Pack",
      desc: "Accurate, efficient, and streamlined order fulfillment for growing businesses.",
      icon: IoCubeOutline,
    },
    {
      title: "Drop-Off",
      desc: "Fast, hassle-free counter handling for prepaid and custom client shipments.",
      icon: IoStorefrontOutline,
    },
  ];

  const additionalServices = [
    "Passport Photos & Application Assistance",
    "Fast & Secure Online Document Notarization",
    "Custom Graphic Design, Printing, Banners, Signs & Apparel",
    "Heavy-Duty Packing, Mailing Supplies & 3PL Warehouse Support",
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* About Us Intro Section */}
      <section className="py-12 sm:py-16 bg-white px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Who We Are
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#162d59] tracking-tight">
              About Us
            </h1>
            <div className="w-16 h-1 bg-orange-500 mx-auto mt-3 rounded-full" />
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col lg:flex-row items-stretch">
            {/* Light Story Half */}
            <div className="w-full lg:w-7/12 p-6 sm:p-8 md:p-10 space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed flex flex-col justify-center">
              <p>
                <span className="font-bold text-[#162d59]">
                  Hillside Shipping Services
                </span>{" "}
                is your trusted one-stop shipping, printing, business, and 3PL
                logistics center in Queens, NY. Our mission is simple: help
                individuals and businesses save time, cut costs, and get
                everything done smoothly under one roof.
              </p>
              <p>
                From authorized{" "}
                <span className="font-semibold text-[#162d59]">
                  FedEx, UPS, and DHL
                </span>{" "}
                shipping, packing &amp; mailing supplies, passport services, and
                online notary to custom design, document printing, banners,
                signs, specialty graphics, custom apparel, and full 3PL
                warehouse support, we deliver fast, accurate, and dependable
                service backed by{" "}
                <span className="font-semibold text-[#162d59]">
                  dedicated customer support
                </span>
                .
              </p>
            </div>

            {/* Dark Highlights Half */}
            <div className="w-full lg:w-5/12 bg-[#0f1d3a] text-white p-6 sm:p-8 md:p-10 flex flex-col justify-center space-y-4">
              <h2 className="text-lg font-bold text-white mb-1">
                At a Glance
              </h2>
              <div className="divide-y divide-slate-800/80 border-t border-slate-800 text-sm">
                <div className="py-3">
                  <span className="block text-xs font-bold uppercase tracking-wider text-orange-400">
                    Location
                  </span>
                  <span className="text-slate-200 font-medium">
                    106-38 Guy R Brewer Blvd, Queens, NY, United States
                  </span>
                </div>
                <div className="py-3">
                  <span className="block text-xs font-bold uppercase tracking-wider text-orange-400">
                    Authorized Carriers
                  </span>
                  <span className="text-slate-200 font-medium">
                    FedEx, UPS &amp; DHL Express / Ground
                  </span>
                </div>
                <div className="py-3">
                  <span className="block text-xs font-bold uppercase tracking-wider text-orange-400">
                    Business Hours
                  </span>
                  <span className="text-slate-200 font-medium">
                    Sunday – Saturday (9:00 AM – 9:00 PM)
                  </span>
                </div>
                <div className="py-3">
                  <span className="block text-xs font-bold uppercase tracking-wider text-orange-400">
                    Contact Email
                  </span>
                  <span className="text-slate-200 font-medium">
                    info@tichillside.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200/80 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Core Operations
            </span>
            <h2 className="text-3xl font-extrabold text-[#162d59] tracking-tight">
              What We Do
            </h2>
            <div className="w-16 h-1 bg-orange-500 mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {operations.map((op) => {
              const Icon = op.icon;
              return (
                <div
                  key={op.title}
                  className="group bg-white p-6 sm:p-8 rounded-xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 hover:-translate-y-1 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-12 w-12 rounded-lg bg-blue-50 border border-blue-100 text-[#162d59] flex items-center justify-center mb-5 group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#162d59] mb-2">
                    {op.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {op.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Support Services Section */}
      <section className="py-12 sm:py-16 bg-white px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row items-stretch">
            {/* Dark Services List Half */}
            <div className="w-full md:w-7/12 bg-[#0f1d3a] text-white p-6 sm:p-8 md:p-10">
              <span className="inline-block px-2.5 py-1 rounded-md bg-[#162d59] border border-slate-700 text-orange-400 text-xs font-bold uppercase tracking-wider mb-3">
                Complete Solutions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
                Additional Support Services
              </h2>
              <ul className="divide-y divide-slate-800/80 border-t border-slate-800">
                {additionalServices.map((srv) => (
                  <li key={srv} className="flex items-center gap-3 py-3.5">
                    <IoCheckmarkCircle
                      className="text-orange-400 shrink-0"
                      size={20}
                    />
                    <span className="text-sm sm:text-base font-medium text-slate-100">
                      {srv}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Light Carrier & CTA Half */}
            <div className="w-full md:w-5/12 bg-white p-6 sm:p-8 md:p-10 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-[#162d59] mb-3">
                Trusted Global Carrier Partners
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                We work closely with trusted carriers, including{" "}
                <span className="font-bold text-[#162d59]">FedEx</span>,{" "}
                <span className="font-bold text-[#162d59]">UPS</span>, and{" "}
                <span className="font-bold text-[#162d59]">DHL</span>, to
                guarantee reliability and worldwide coverage for every shipment.
              </p>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-lg shadow-sm transition-colors"
                >
                  Get a Custom Quote
                  <IoArrowForward />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
