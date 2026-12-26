import React from "react";
import Image from "next/image";
import Button from "./UI/Button";

const HeroSection = ({
  image,
  title,
  desc,
  buttonText,
  buttonLink,
}) => {
  return (
    <section className="relative w-full min-h-[400px] sm:min-h-[470px] flex items-center justify-center text-white overflow-hidden py-12 sm:py-16 border-b-4 border-orange-500">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={image || "/images/heroBackgroundImage.webp"}
          alt={title || "Hillside Shipping Services"}
          fill
          sizes="100vw"
          className="object-cover scale-[1.02]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f2042]/80 via-[#162d59]/65 to-[#0f2042]/85" />
      </div>

      {/* Centered Content (CSS fade-in-up for zero-JS instant LCP) */}
      <div className="relative z-10 text-center w-full container mx-auto px-4 font-sans max-w-4xl">
        <div
          className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-[#0f2042]/80 backdrop-blur-sm border border-orange-400/40 text-orange-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5 sm:mb-6"
          style={{ animationDelay: "0ms" }}
        >
          Queens, NY • Authorized FedEx, UPS &amp; DHL Center
        </div>

        <h1
          className="animate-fade-in-up text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-5 leading-tight tracking-tight drop-shadow-sm"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>

        <p
          className="animate-fade-in-up text-sm sm:text-lg md:text-xl mb-7 sm:mb-8 mx-auto max-w-3xl text-slate-100 leading-relaxed"
          style={{ animationDelay: "160ms" }}
        >
          {desc}
        </p>

        {buttonText && (
          <div
            className="animate-fade-in-up flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
            style={{ animationDelay: "240ms" }}
          >
            <Button
              href={buttonLink || "/contact"}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto rounded-lg px-8 py-3.5 text-base sm:text-lg font-bold shadow-md transition-all duration-200"
            >
              {buttonText}
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-lg px-7 py-3.5 text-base sm:text-lg font-semibold border-white/50 text-white hover:bg-white hover:text-[#162d59] transition-all duration-200"
            >
              View Services
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
