const logoSymbol = "https://www.figma.com/api/mcp/asset/b35faa9f-090a-4a6b-b4fa-951369dfbf2e"
const phoneIcon = "https://www.figma.com/api/mcp/asset/e954bc76-a421-423f-bb73-43b662fd7375"
const arrowRight = "https://www.figma.com/api/mcp/asset/f69a198f-48c8-4e2e-9e5b-b1deb6a91328"

const features = [
  "Classic or Modern Styling",
  "Impact Rated",
  "Thermally Broken",
  "Slender Sight Lines",
]

export default function About() {
  return (
    <section className="relative max-w-[1440px] mx-auto px-[38px] py-[78px]">
      <div className="flex gap-12">
        {/* Left Column */}
        <div className="w-[45%]">
          <h2 className="text-[80px] text-black font-normal leading-[75px] tracking-[-1.6px]">
            CUSTOM<br />METAL
          </h2>

          {/* Features List */}
          <div className="mt-[100px] relative">
            {/* Logo Symbol watermark */}
            <div className="absolute -top-[80px] left-[140px] w-[393px] h-[641px] opacity-5 pointer-events-none">
              <img src={logoSymbol} alt="" className="w-full h-full object-cover" />
            </div>

            {features.map((feature, i) => (
              <div key={i} className="border-t border-[#e0e0e0] py-[16px] flex items-center gap-[20px]">
                <div className="w-[13px] h-0 flex-shrink-0">
                  <img src={arrowRight} alt="" className="w-full" />
                </div>
                <span className="text-[20px] text-black font-medium">{feature}</span>
              </div>
            ))}
            <div className="border-t border-[#e0e0e0]" />
          </div>
        </div>

        {/* Middle Column */}
        <div className="w-[28%] pt-[8px]">
          <p className="text-[34px] text-black font-medium tracking-[-0.68px] opacity-20">About</p>
          <p className="text-[18px] text-black font-medium leading-normal mt-[30px]">
            With over 30 years of expertise, we deliver precision-engineered systems In steel, stainless steel, bronze, and aluminium to meet the highest standards in fenestration.
          </p>
        </div>

        {/* Right Column */}
        <div className="w-[27%]">
          {/* Phone */}
          <div className="flex items-center gap-2">
            <img src={phoneIcon} alt="" className="w-[24px] h-[24px]" />
            <span className="text-[18px] text-black tracking-[-0.36px]">(862) 343-9299</span>
          </div>

          {/* Headquartered section */}
          <div className="mt-[413px]">
            <p className="text-[18px] text-black font-medium">Headquartered in the USA,</p>
            <p className="text-[18px] text-black leading-[26px] mt-[20px] w-[347px]">
              Our extensive network of installation partners spans the United States and Canada, ensuring seamless service nationwide. Our mission is to empower homeowners and builders with sustainable, high-performance custom metal windows and doors that enhance energy efficiency and architectural appeal.
            </p>

            {/* Contact Button */}
            <div className="mt-[30px] bg-[#786344] h-[48px] w-[179px] flex items-center relative">
              <div className="absolute left-[3px] top-[3px] w-[42px] h-[42px] border border-white" />
              <div className="absolute left-[23px] top-[13px] w-[2px] h-[21px] bg-white rounded-[10px]" />
              <span className="text-white text-[14px] font-bold tracking-[-0.28px] ml-[46px]">CONTACT US</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
