import React from "react";
import Image from "next/image";
import {
  deliveryCartonService,
  designNotaryPassportService,
  printingBusinessService,
  graphicsApparelService,
  threePLService,
  warehouseSupportService,
} from "@/Constants/ServiceItems";
import ServiceCard from "./UI/ServiceCard";

export default function Services() {
  return (
    <section id="services" className="w-full bg-slate-50 relative z-10 pb-12">
      {/* Authorized Carriers Strip */}
      <div className="w-full bg-white border-y border-slate-200 py-7 px-4">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-14">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-500">
            Authorized Shipping Partners
          </span>
          <Image
            src="/CompanyIcon/FedEx.png"
            alt="FedEx"
            width={160}
            height={64}
            className="h-12 md:h-14 w-auto object-contain"
          />
          <Image
            src="/CompanyIcon/ups.png"
            alt="UPS"
            width={80}
            height={64}
            className="h-12 md:h-14 w-auto object-contain"
          />
          <div className="bg-[#FFCC00] px-5 py-2 rounded-lg font-black italic tracking-tight text-[#D40511] text-2xl md:text-3xl leading-none shadow-xs">
            DHL
          </div>
        </div>
      </div>

      <ServiceCard
        id="shipping-supplies"
        items={deliveryCartonService}
        align="md:flex-row"
        image="/images/service-shipping-supplies.jpg"
        header={true}
      />
      <ServiceCard
        id="design-notary"
        items={designNotaryPassportService}
        align="md:flex-row-reverse"
        image="/images/service-design-notary.jpg"
      />
      <ServiceCard
        id="printing-business"
        items={printingBusinessService}
        align="md:flex-row"
        image="/images/service-printing-business.jpg"
      />
      <ServiceCard
        id="graphics-apparel"
        items={graphicsApparelService}
        align="md:flex-row-reverse"
        image="/images/service-graphics-apparel.jpg"
      />
      <ServiceCard
        id="3pl-services"
        items={threePLService}
        align="md:flex-row"
        image="/images/service-3pl-logistics.jpg"
      />
      <ServiceCard
        id="warehouse-support-summary"
        items={warehouseSupportService}
        align="md:flex-row-reverse"
        image="/images/service-warehouse-support.jpg"
      />
    </section>
  );
}
