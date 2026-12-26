export default function Loading() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0b1528] z-50">
      <div className="relative flex flex-col items-center">
        {/* Animated Outer Ring */}
        <div className="absolute inset-0 -m-8 rounded-full border-4 border-transparent border-t-[#162d59] border-r-orange-500 border-b-blue-400 animate-spin opacity-60"></div>

        {/* Brand Name with Pulse */}
        <div className="relative animate-pulse">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Hillside <span className="text-orange-400">Shipping Services</span>
          </span>
        </div>

        {/* Loading Dots */}
        <div className="mt-8 flex items-center space-x-2">
          <div className="h-2.5 w-2.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="h-2.5 w-2.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="h-2.5 w-2.5 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
}
