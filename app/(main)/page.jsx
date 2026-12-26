import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import Services from "@/components/Services";

const HowItWorks = dynamic(() => import("@/components/HowItWorks"));
const WhyChooseUs = dynamic(() => import("@/components/WhyChooseUs"));
const GetStartedToday = dynamic(() => import("@/components/GetStartedToday"));
const Testimonial = dynamic(() => import("@/components/Testimonial"));
const FAQ = dynamic(() => import("@/components/FAQ"));

export default function Home() {
  return (
    <div className="relative">
      <HeroSection
        title="Hillside Shipping Services"
        desc="Your trusted one-stop shipping, print, notary & logistics hub — Authorized FedEx, UPS & DHL Shipping, Packing & Mailing Supplies, Passport & Online Notary, Design, Printing, and 3PL Warehouse Support."
        buttonText="Get Your Custom Quote"
        buttonLink="/contact"
      />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <GetStartedToday />
      <Testimonial />
      <FAQ />
    </div>
  );
}
