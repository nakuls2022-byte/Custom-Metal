import Image from "next/image";

const featuredImage =
  "https://www.figma.com/api/mcp/asset/587736b7-0c20-4253-b2e9-6a92dfd34c77";

export default function FeaturedSystem() {
  return (
    <section className="relative bg-brand py-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-10">
        {/* Section title */}
        <h2 className="text-white text-[80px] leading-[75px] tracking-[-1.6px] uppercase mb-16">
          Featured System
        </h2>

        {/* Content area */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left feature tags */}
          <div className="lg:w-1/4 space-y-8">
            <div className="border border-[#a2a2a2] rounded-[10px] bg-gradient-to-b from-white/10 to-[#999999]/10 px-6 py-5">
              <p className="text-white text-[18px] leading-[22px]">
                Powder Coat or Patina Finish
              </p>
            </div>
            <div className="border border-[#a2a2a2] rounded-[10px] bg-gradient-to-b from-white/10 to-[#999999]/10 px-6 py-5">
              <p className="text-white text-[18px] leading-[22px]">
                Fully Welded Corners
              </p>
            </div>
          </div>

          {/* Center image */}
          <div className="lg:w-2/4 relative">
            <div className="relative w-full h-[750px]">
              <Image
                src={featuredImage}
                alt="SlimLine 50 Thermal Steel system window cross section"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right feature tags */}
          <div className="lg:w-1/4 space-y-8">
            <div className="border border-[#a2a2a2] rounded-[10px] bg-gradient-to-b from-white/10 to-[#999999]/10 px-6 py-5">
              <p className="text-white text-[18px] leading-[22px]">
                Double or Triple Pane Insulating Glass
              </p>
            </div>
            <div className="border border-[#a2a2a2] rounded-[10px] bg-gradient-to-b from-white/10 to-[#999999]/10 px-6 py-5">
              <p className="text-white text-[18px] leading-[22px]">
                Choice of Glazing Beads In or Out
              </p>
            </div>
            <div className="border border-[#a2a2a2] rounded-[10px] bg-gradient-to-b from-white/10 to-[#999999]/10 px-6 py-5">
              <p className="text-white text-[18px] leading-[22px]">
                Compression Gaskets
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications section */}
      <div className="bg-brand-light mt-20">
        <div className="max-w-[1440px] mx-auto px-10 py-16">
          {/* Standard Features & Unique Options */}
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Standard Features */}
            <div className="lg:w-1/2">
              <h3 className="text-[18px] font-bold uppercase tracking-[-0.18px] leading-[22px] mb-8">
                Standard Features
              </h3>
              <ul className="space-y-2 text-[18px] tracking-[-0.18px] list-disc ml-7">
                <li className="leading-[43px]">
                  Narrow Profiles for Slender Sightlines
                </li>
                <li className="leading-[43px]">
                  True Thermally-Broken Frames &amp; Sash
                </li>
                <li className="leading-[43px]">Fully Welded Construction</li>
                <li className="leading-[43px]">
                  High Performance 1-1/8&quot; Double Pane Low-E IGU
                </li>
                <li className="leading-[43px]">Warm Edge Glass Spacers</li>
                <li className="leading-[43px]">Thermally-Broken Mullions</li>
                <li className="leading-[43px]">Thermally-Broken Thresholds</li>
                <li className="leading-[43px]">
                  Concealed Multi-Point Locking
                </li>
                <li className="leading-[43px]">
                  Stainless Steel Hardware Components
                </li>
                <li className="leading-[43px]">
                  AAMA 2604 Superdurable Powdercoat Finish
                </li>
                <li className="leading-[43px]">Choose any RAL color</li>
              </ul>
            </div>

            {/* Unique Options */}
            <div className="lg:w-1/2">
              <h3 className="text-[18px] font-bold uppercase tracking-[-0.18px] leading-[22px] mb-8">
                Unique Options
              </h3>
              <ul className="space-y-2 text-[18px] tracking-[-0.18px] list-disc ml-7">
                <li className="leading-[43px]">Classic or Modern Styling</li>
                <li className="leading-[43px]">
                  Steel, Stainless Steel, or Bronze Frames
                </li>
                <li className="leading-[43px]">
                  In-Swing or Out-Swing Operation
                </li>
                <li className="leading-[43px]">Inside or Outside Glazed</li>
                <li className="leading-[43px]">
                  Choice of Glazing Bead Profiles
                </li>
                <li className="leading-[43px]">Custom Glass Specification</li>
                <li className="leading-[43px]">SDL or TDL Muntin Grids</li>
                <li className="leading-[43px]">
                  Full Range of Decorative Hardware
                </li>
                <li className="leading-[43px]">
                  Split finishes, Custom color matching
                </li>
                <li className="leading-[43px]">AAMA 2605 (Kynar) finish</li>
                <li className="leading-[43px]">
                  Shaped, Arched, Curved Units
                </li>
              </ul>
            </div>
          </div>

          {/* System name and CTA */}
          <div className="text-center mt-16">
            <p className="text-[30px] font-medium tracking-[-0.6px] mb-8">
              SlimLine 50 Thermal Steel system
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-3 bg-brand text-white text-[14px] font-bold uppercase tracking-[-0.28px] px-8 py-3 hover:bg-brand/90 transition-colors"
            >
              <span className="w-[2px] h-[21px] bg-white rounded-[10px]" />
              View All Systems
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
