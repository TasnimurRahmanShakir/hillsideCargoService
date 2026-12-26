"use client";

import React from "react";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { sendEmail } from "@/app/actions/formAction";

export default function ContactPage() {
  const form = React.useRef();
  const [isPending, setIsPending] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsPending(true);
    await sendEmail(form, "New Contact Message");
    setIsPending(false);
  };

  const inputClasses =
    "w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 transition-all";

  return (
    <section className="py-12 sm:py-16 bg-slate-50 min-h-screen px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#162d59] tracking-tight">
            Contact Us
          </h1>
          <div className="w-16 h-1 bg-orange-500 mx-auto mt-3 mb-4 rounded-full" />
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            We&apos;d love to hear from you. Fill out the form below or reach
            out directly to our Queens, NY center.
          </p>
        </div>

        {/* Unified Dark & Light Split Card */}
        <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col lg:flex-row items-stretch">
          {/* Left Column: Light Contact Form */}
          <div className="w-full lg:w-7/12 p-6 sm:p-8 md:p-10 bg-white">
            <h2 className="text-xl sm:text-2xl font-bold text-[#162d59] mb-6">
              Send Us a Message
            </h2>

            <form ref={form} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-semibold text-[#162d59]"
                  >
                    First Name <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="John"
                    required
                    className={inputClasses}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-semibold text-[#162d59]"
                  >
                    Last Name <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Doe"
                    required
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#162d59]"
                  >
                    Email <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    className={inputClasses}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#162d59]"
                  >
                    Phone <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    required
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#162d59]"
                >
                  Your Message <span className="text-orange-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your shipping, printing, notary, or 3PL needs..."
                  required
                  className={`${inputClasses} resize-none`}
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-10 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Dark Brand Navy Contact Info */}
          <div className="w-full lg:w-5/12 bg-[#0f1d3a] text-white p-6 sm:p-8 md:p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Contact Information
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                Visit our Queens location or connect with our team by phone or
                email during business hours.
              </p>

              <div className="space-y-6">
                {/* Head Office */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#162d59] border border-slate-700/80 text-orange-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                      Head Office
                    </h3>
                    <p className="font-semibold text-white">
                      Hillside Shipping Services
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      106-38 Guy R Brewer Blvd,
                      <br />
                      Queens, NY, United States
                    </p>
                  </div>
                </div>

                {/* Call Us */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#162d59] border border-slate-700/80 text-orange-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                      Call Us
                    </h3>
                    <a
                      href="tel:+19296096538"
                      className="text-slate-100 hover:text-orange-300 font-semibold transition-colors"
                    >
                      +1 929-609-6538
                    </a>
                  </div>
                </div>

                {/* Send Us Email */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#162d59] border border-slate-700/80 text-orange-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                      Email Us
                    </h3>
                    <a
                      href="mailto:info@tichillside.com"
                      className="text-slate-100 hover:text-orange-300 font-semibold transition-colors break-all"
                    >
                      info@tichillside.com
                    </a>
                  </div>
                </div>

                {/* Open Time */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#162d59] border border-slate-700/80 text-orange-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                      Open Time
                    </h3>
                    <p className="text-slate-200 text-sm font-medium">
                      Sunday – Saturday (9:00 AM – 9:00 PM)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                Authorized FedEx, UPS &amp; DHL Shipping Center
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
