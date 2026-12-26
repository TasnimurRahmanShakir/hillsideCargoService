import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";
import SectionHeading from "@/components/UI/SectionHeading";
import PhotoGallery from "@/components/UI/PhotoGallery";

const storePhotos = [
  {
    id: 1,
    src: "/images/service-shipping-supplies.jpg",
    alt: "Shipping, Packing & Mailing Supplies",
  },
  {
    id: 2,
    src: "/images/service-design-notary.jpg",
    alt: "Design, Passport & Online Notary Services",
  },
  {
    id: 3,
    src: "/images/service-printing-business.jpg",
    alt: "Document Printing & Business Essentials",
  },
  {
    id: 4,
    src: "/images/service-graphics-apparel.jpg",
    alt: "Banners, Specialty Graphics & Custom Apparel",
  },
  {
    id: 5,
    src: "/images/service-3pl-logistics.jpg",
    alt: "3PL Logistics & Inventory Management",
  },
  {
    id: 6,
    src: "/images/service-warehouse-support.jpg",
    alt: "Warehouse Pick & Pack Support",
  },
  {
    id: 7,
    src: "/images/hero-bg-modern.jpg",
    alt: "Hillside Shipping Center Hub",
  },
  {
    id: 8,
    src: "/images/why-choose-us-modern.jpg",
    alt: "Dedicated Logistics & Print Specialist",
  },
];

const facilityPhotos = [
  { id: 101, src: "/warehouse/warehoue-1.jpg", alt: "Warehouse Facility 1" },
  { id: 102, src: "/warehouse/warehoue-2.jpg", alt: "Warehouse Facility 2" },
  { id: 103, src: "/warehouse/warehoue-3.jpg", alt: "Warehouse Facility 3" },
  { id: 104, src: "/warehouse/warehoue-4.jpg", alt: "Warehouse Facility 4" },
];

const storeHighlights = [
  {
    id: 1,
    image: "/images/hero-bg-modern.jpg",
    tag: "Queens, NY Hub",
    title: "Express Shipping & Drop-Off Counter",
    desc: "Fast authorized FedEx, UPS & DHL counter service, packing supplies, and parcel drop-off.",
    href: "/services/courier-delivery",
  },
  {
    id: 2,
    image: "/images/service-printing-business.jpg",
    tag: "Print & Notary",
    title: "Design, Print & Online Notary Studio",
    desc: "High-speed document printing, business cards, banners, passport photos, and notarization.",
    href: "/services#design-notary",
  },
  {
    id: 3,
    image: "/images/service-3pl-logistics.jpg",
    tag: "3PL & Fulfillment",
    title: "Warehouse & 3PL Operations Tour",
    desc: "Organized pallet racking, inventory management, and accurate pick-and-pack fulfillment.",
    href: "/services/warehouse-support",
  },
];

export default function Media() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Store & Service Photos - Clean Light Section */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Our Gallery
            </span>
            <SectionHeading
              title="Store & Service Photos"
              className="mb-3 text-[#162d59]"
            />
            <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full" />
          </div>
          <PhotoGallery images={storePhotos} />
        </div>
      </section>

      {/* Warehouse & Facility Photos - Dark Brand Navy Section */}
      <section className="py-14 sm:py-18 bg-[#0f1d3a] border-y-4 border-orange-500">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block px-3.5 py-1 rounded-md bg-[#162d59] border border-slate-700 text-orange-400 text-xs font-bold uppercase tracking-wider mb-3">
              Facility &amp; Operations
            </span>
            <SectionHeading
              title="Warehouse & Fulfillment Gallery"
              className="mb-3 text-white"
            />
            <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full" />
          </div>
          <PhotoGallery
            images={facilityPhotos}
            aspectRatio="aspect-[4/3]"
            columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          />
        </div>
      </section>

      {/* Store & Service Highlights - Clean Light Section with Dark-Bottom Cards */}
      <section className="py-14 sm:py-18 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Center Showcase
            </span>
            <SectionHeading
              title="Store & Service Highlights"
              className="mb-3 text-[#162d59]"
            />
            <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {storeHighlights.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#0f1d3a]/25 group-hover:bg-[#0f1d3a]/40 transition-colors flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <FaPlay className="ml-0.5 text-sm" />
                    </div>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0f1d3a]/90 text-orange-400 text-[11px] font-bold uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>

                <div className="p-5 sm:p-6 bg-[#0f1d3a] text-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
