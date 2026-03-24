export default function Hero() {
  return (
    <section className="relative h-[883px] w-full overflow-hidden">
      {/* Background image - using a gradient placeholder since the hero bg is a shutterstock image */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-800 via-amber-700 to-amber-600" />
      <div className="absolute inset-0 bg-black/30" />

      {/* Hero text */}
      <div className="relative z-10 h-full flex flex-col justify-center px-10">
        <div className="mt-[100px]">
          <p className="text-[14px] font-bold text-white uppercase tracking-[-0.16px] leading-[20px] max-w-[309px] mb-8">
            Cutting-edge design. Exceptional performance. Engineered for comfort
            &amp; security.
          </p>

          <h1 className="text-[#f1f1f1] leading-[75px] tracking-[-1.98px]">
            <span className="block text-[99px] font-medium">THERMAL STEEL</span>
            <span className="block text-[99px] font-medium ml-[25%]">
              BRONZE, ALUMINIUM
            </span>
            <span className="block text-[99px] font-medium ml-[33%]">
              WINDOWS &amp; DOORS
            </span>
          </h1>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-[80px] left-10 flex items-center gap-6">
          <p className="text-[16px] font-bold text-white uppercase tracking-[-0.16px]">
            01/03
          </p>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-[84px] left-1/2 -translate-x-1/2 flex items-center gap-3">
          <span className="w-[10px] h-[10px] bg-[#d9d9d9]" />
          <span className="w-[10px] h-[10px] bg-[#d9d9d9] opacity-20" />
          <span className="w-[10px] h-[10px] bg-[#d9d9d9] opacity-20" />
        </div>

        {/* Navigation arrows */}
        <div className="absolute bottom-[80px] right-10 flex items-center gap-3">
          <button
            className="w-[42px] h-[42px] border border-white/50 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Previous slide"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="w-[42px] h-[42px] border border-white/50 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Next slide"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
