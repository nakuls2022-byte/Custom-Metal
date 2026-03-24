const heroImage = "https://www.figma.com/api/mcp/asset/55841bf3-3302-45c3-bf84-443f99489bdd"
const navArrowRight = "https://www.figma.com/api/mcp/asset/9692ae81-d802-484c-8013-e09a552e5ba1"
const navArrowLeft = "https://www.figma.com/api/mcp/asset/d55c1c3d-68a1-4381-b26b-1ed128942a93"

export default function Hero() {
  return (
    <section className="relative w-full h-[883px] mt-[70px]">
      {/* Background Image */}
      <div className="absolute inset-0 bg-black">
        <img src={heroImage} alt="" className="w-full h-full object-cover opacity-70" />
      </div>

      {/* Hero Text */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-[38px]">
        {/* Tagline */}
        <p className="absolute top-[518px] left-[38px] text-white text-[16px] font-bold leading-[20px] tracking-[-0.16px] uppercase w-[309px]">
          Cutting-edge design. Exceptional performance. Engineered for comfort &amp; security.
        </p>

        {/* Main Heading Lines */}
        <h1 className="absolute top-[409px] left-[38px] text-[#f1f1f1] text-[99px] font-medium leading-[75.351px] tracking-[-1.98px]">
          THERMAL STEEL
        </h1>
        <h1 className="absolute top-[499px] left-[398px] text-[#f1f1f1] text-[99px] font-medium leading-[75.351px] tracking-[-1.98px]">
          BRONZE, ALUMINIUM
        </h1>
        <h1 className="absolute top-[589px] left-[526px] text-[#f1f1f1] text-[99px] font-medium leading-[75.351px] tracking-[-1.98px]">
          WINDOWS &amp; DOORS
        </h1>

        {/* Slide Counter */}
        <p className="absolute bottom-[80px] left-[38px] text-white text-[16px] font-bold leading-[20px] tracking-[-0.16px] uppercase">
          01/03
        </p>

        {/* Dots */}
        <div className="absolute bottom-[84px] left-1/2 -translate-x-1/2 flex gap-[12px]">
          <div className="w-[10px] h-[10px] bg-[#d9d9d9]" />
          <div className="w-[10px] h-[10px] bg-[#d9d9d9] opacity-20" />
          <div className="w-[10px] h-[10px] bg-[#d9d9d9] opacity-20" />
        </div>

        {/* Nav Arrows */}
        <div className="absolute bottom-[91px] right-[38px] flex gap-3">
          <div className="w-[42px] h-[42px] cursor-pointer">
            <img src={navArrowLeft} alt="Previous" className="w-full h-full" />
          </div>
          <div className="w-[42px] h-[42px] cursor-pointer">
            <img src={navArrowRight} alt="Next" className="w-full h-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
