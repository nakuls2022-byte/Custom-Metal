const windowImage = "https://www.figma.com/api/mcp/asset/55841bf3-3302-45c3-bf84-443f99489bdd"
const connector1 = "https://www.figma.com/api/mcp/asset/eda4e95b-7232-44aa-b0fd-8f5258fb8beb"
const connector2 = "https://www.figma.com/api/mcp/asset/f6375777-0a7f-4819-8dae-cc05500b5c43"
const connector3 = "https://www.figma.com/api/mcp/asset/6e0b73b2-1b45-4bae-8c26-40f6057f7587"
const connector4 = "https://www.figma.com/api/mcp/asset/45011863-92a0-4ef9-9c20-e025ecd3dab5"
const connector5 = "https://www.figma.com/api/mcp/asset/7bc0b637-4582-4347-9658-1bd3c0316030"
const dotMarker = "https://www.figma.com/api/mcp/asset/15b435af-c833-4dde-b14b-117c64afa45a"

const standardFeatures = [
  "Narrow Profiles for Slender Sightlines",
  "True Thermally-Broken Frames & Sash",
  "Fully Welded Construction",
  'High Performance 1-1/8" Double Pane Low-E IGU',
  "Warm Edge Glass Spacers",
  "Thermally-Broken Mullions",
  "Thermally-Broken Thresholds",
  "Concealed Multi-Point Locking",
  "Stainless Steel Hardware Components",
  "AAMA 2604 Superdurable Powdercoat Finish",
  "Choose any RAL color",
]

const uniqueOptions = [
  "Classic or Modern Styling",
  "Steel, Stainless Steel, or Bronze Frames",
  "In-Swing or Out-Swing Operation",
  "Inside or Outside Glazed",
  "Choice of Glazing Bead Profiles",
  "Custom Glass Specification",
  "SDL or TDL Muntin Grids",
  "Full Range of Decorative Hardware",
  "Split finishes, Custom color matching",
  "AAMA 2605 (Kynar) finish",
  "Shaped, Arched, Curved Units",
]

export default function FeaturedSystem() {
  return (
    <section className="w-full">
      {/* Brown Hero Section with Window Image */}
      <div className="bg-[#786344] relative overflow-hidden" style={{ minHeight: '680px' }}>
        <div className="max-w-[1440px] mx-auto px-[70px] py-[60px] relative">
          <h2 className="text-white text-[80px] font-normal leading-[75px] tracking-[-1.6px] uppercase">
            Featured System
          </h2>

          {/* Window image and annotation labels */}
          <div className="relative mt-[50px] flex">
            {/* Left Labels */}
            <div className="w-[300px] flex flex-col gap-[80px] mt-[40px]">
              <div className="bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(153,153,153,0.1)] border border-[#a2a2a2] rounded-[10px] h-[78px] flex items-center px-6">
                <p className="text-white text-[18px] leading-[22px]">Powder Coat or Patina Finish</p>
              </div>
              <div className="bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(153,153,153,0.1)] border border-[#a2a2a2] rounded-[10px] h-[78px] flex items-center px-6 w-[243px]">
                <p className="text-white text-[18px] leading-[22px]">Fully Welded Corners</p>
              </div>
            </div>

            {/* Center Window Image */}
            <div className="flex-1 flex justify-center relative">
              <div className="w-[563px] h-[750px]">
                <img src={windowImage} alt="SlimLine 50 Window" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Right Labels */}
            <div className="w-[260px] flex flex-col gap-[35px] mt-[0px]">
              <div className="bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(153,153,153,0.1)] border border-[#a2a2a2] rounded-[10px] h-[78px] flex items-center px-6">
                <p className="text-white text-[18px] leading-[22px] w-[190px]">Double or Triple Pane Insulating Glass</p>
              </div>
              <div className="bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(153,153,153,0.1)] border border-[#a2a2a2] rounded-[10px] h-[78px] flex items-center px-6">
                <p className="text-white text-[18px] leading-[22px]">Choice of Glazing Beads<br />In or Out</p>
              </div>
              <div className="bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(153,153,153,0.1)] border border-[#a2a2a2] rounded-[10px] h-[78px] flex items-center px-6">
                <p className="text-white text-[18px] leading-[22px]">Compression Gaskets</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Beige Features Section */}
      <div className="bg-[#f0e8db]">
        <div className="max-w-[1440px] mx-auto px-[70px] py-[60px]">
          {/* Features Lists */}
          <div className="flex gap-[80px] mt-[10px]">
            {/* Standard Features */}
            <div className="flex-1">
              <h3 className="text-[18px] text-black font-bold leading-[22px] tracking-[-0.18px] uppercase mb-[20px]">
                Standard Features
              </h3>
              <ul className="list-disc pl-[27px]">
                {standardFeatures.map((f, i) => (
                  <li key={i} className="text-[18px] text-black tracking-[-0.18px] leading-[43px]">{f}</li>
                ))}
              </ul>
            </div>

            {/* Unique Options */}
            <div className="flex-1">
              <h3 className="text-[18px] text-black font-bold leading-[22px] tracking-[-0.18px] uppercase mb-[20px]">
                Unique Options
              </h3>
              <ul className="list-disc pl-[27px]">
                {uniqueOptions.map((f, i) => (
                  <li key={i} className="text-[18px] text-black tracking-[-0.18px] leading-[43px]">{f}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* SlimLine CTA */}
          <div className="text-center mt-[60px]">
            <p className="text-[30px] text-black font-medium tracking-[-0.6px]">
              SlimLine 50 Thermal Steel system
            </p>
            <div className="mt-[20px] inline-flex items-center">
              <div className="bg-[#786344] h-[48px] flex items-center relative px-4">
                <div className="absolute left-[3px] top-[3px] w-[42px] h-[42px] border border-white" />
                <div className="absolute left-[23px] top-[13px] w-[2px] h-[21px] bg-white rounded-[10px]" />
                <span className="text-white text-[14px] font-bold tracking-[-0.28px] uppercase ml-[50px] pr-4">
                  View All Systems
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
