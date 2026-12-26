import React from "react";

export default function Payment() {
  const bankFields = [
    { label: "Bank Name", value: "CITI BANK" },
    { label: "Account Name", value: "Tic Innovative Inc" },
    { label: "Account Number", value: "6879224714", mono: true },
    { label: "Routing Number", value: "021000089", mono: true },
    {
      label: "Address",
      value: "106-38 Guy R Brewer Blvd, Queens, NY, United States",
    },
  ];

  return (
    <section className="bg-slate-50 min-h-screen py-12 sm:py-16 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10">
          <span className="inline-block px-3 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
            Payment Information
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#162d59] tracking-tight">
            USA Bank Details
          </h1>
          <div className="w-16 h-1 bg-orange-500 mt-3 rounded-full" />
        </div>

        {/* Citi Bank Card (Light Logo Half + Dark Details Half) */}
        <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden mb-8 flex flex-col md:flex-row items-stretch">
          <div className="w-full md:w-1/3 bg-white flex justify-center items-center p-8 border-b md:border-b-0 md:border-r border-slate-100">
            {/* Citi Logo SVG */}
            <svg
              viewBox="35 0 150 85"
              className="w-52 md:w-60 h-auto"
              aria-label="Citi Bank"
            >
              <path
                d="M95 26 C115 4, 155 4, 175 26"
                fill="none"
                stroke="#EE1B22"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <text
                x="110"
                y="72"
                textAnchor="middle"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="700"
                fontSize="62"
                fill="#003B70"
                letterSpacing="-1"
              >
                citi
              </text>
            </svg>
          </div>

          <div className="w-full md:w-2/3 bg-[#0f1d3a] text-white p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-extrabold tracking-tight text-white">
                CITI BANK
              </h2>
              <span className="px-2.5 py-1 rounded-md bg-[#162d59] border border-slate-700 text-orange-400 text-xs font-bold uppercase tracking-wider">
                Wire / ACH
              </span>
            </div>

            <div className="divide-y divide-slate-800/80 border-t border-slate-800">
              {bankFields.map((field) => (
                <div
                  key={field.label}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                    {field.label}
                  </span>
                  <span
                    className={`text-sm sm:text-base text-slate-100 ${
                      field.mono ? "font-mono font-bold tracking-wide" : "font-medium"
                    }`}
                  >
                    {field.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Other Payment Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Zelle */}
          <div className="group bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 hover:-translate-y-1 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex items-stretch">
            <div className="w-32 sm:w-36 bg-slate-50 p-4 flex items-center justify-center shrink-0 border-r border-slate-100">
              <div className="w-24 h-12 rounded-md bg-[#6D1ED4] flex items-center justify-center shadow-xs">
                <span className="text-white font-extrabold text-xl tracking-tight">
                  Zelle
                </span>
              </div>
            </div>
            <div className="flex-1 bg-[#0f1d3a] p-5 flex flex-col justify-center min-w-0">
              <h3 className="font-bold text-white text-base mb-0.5">Zelle</h3>
              <p className="text-orange-300 text-sm font-medium truncate">
                azharflex5@gmail.com
              </p>
            </div>
          </div>

          {/* Wise */}
          <div className="group bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 hover:-translate-y-1 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex items-stretch">
            <div className="w-32 sm:w-36 bg-slate-50 p-4 flex items-center justify-center shrink-0 border-r border-slate-100">
              <div className="w-24 h-12 rounded-md bg-[#9FE870] flex items-center justify-center shadow-xs">
                <span className="text-[#163300] font-black text-xl tracking-tight">
                  WISE
                </span>
              </div>
            </div>
            <div className="flex-1 bg-[#0f1d3a] p-5 flex flex-col justify-center min-w-0">
              <h3 className="font-bold text-white text-base mb-0.5">Wise</h3>
              <p className="text-orange-300 text-sm font-medium truncate">
                accounts@ticonsultancy.co.uk
              </p>
            </div>
          </div>

          {/* Payoneer */}
          <div className="group bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 hover:-translate-y-1 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex items-stretch">
            <div className="w-32 sm:w-36 bg-slate-50 p-4 flex items-center justify-center shrink-0 border-r border-slate-100">
              <div className="w-24 h-12 rounded-md bg-white border border-slate-200 flex items-center justify-center gap-1.5 px-2 shadow-xs">
                <span className="w-4 h-4 rounded-full border-4 border-[#FF4800] inline-block shrink-0" />
                <span className="text-gray-900 font-bold text-xs tracking-tight">
                  Payoneer
                </span>
              </div>
            </div>
            <div className="flex-1 bg-[#0f1d3a] p-5 flex flex-col justify-center min-w-0">
              <h3 className="font-bold text-white text-base mb-0.5">Payoneer</h3>
              <p className="text-orange-300 text-sm font-medium truncate">
                ticinnovative69@gmail.com
              </p>
            </div>
          </div>

          {/* Paypal */}
          <div className="group bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#162d59] hover:border-t-orange-500 hover:-translate-y-1 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex items-stretch">
            <div className="w-32 sm:w-36 bg-slate-50 p-4 flex items-center justify-center shrink-0 border-r border-slate-100">
              <div className="w-24 h-12 rounded-md bg-[#003087] flex items-center justify-center shadow-xs">
                <span className="font-extrabold italic text-base tracking-tight">
                  <span className="text-white">Pay</span>
                  <span className="text-[#0079C1]">Pal</span>
                </span>
              </div>
            </div>
            <div className="flex-1 bg-[#0f1d3a] p-5 flex flex-col justify-center min-w-0">
              <h3 className="font-bold text-white text-base mb-0.5">Paypal</h3>
              <p className="text-orange-300 text-sm font-medium truncate">
                mdazharu915@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
