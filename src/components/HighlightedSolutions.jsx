const project1 = "https://www.figma.com/api/mcp/asset/201856e1-5273-449f-8b6b-65debbd816f1"
const project2 = "https://www.figma.com/api/mcp/asset/6b0cadec-fa03-485a-b519-61016f146cff"
const project3 = "https://www.figma.com/api/mcp/asset/61530a09-214c-4555-9cf5-01931be75acb"
const carouselLeft = "https://www.figma.com/api/mcp/asset/a3109a3f-2de0-4724-910b-22a77906c208"
const carouselRight = "https://www.figma.com/api/mcp/asset/d61693e1-13f6-48fc-9486-7bb4903abeb9"
const arrowRight = "https://www.figma.com/api/mcp/asset/f69a198f-48c8-4e2e-9e5b-b1deb6a91328"

const solutions = [
  { label: "Thermal Metal Windows", active: true },
  { label: "Historic Landmarks Windows", active: false },
  { label: "Impact Rated Windows & Doors", active: false },
  { label: "Slender Metal Window Walls", active: false },
  { label: "University Series Windows", active: false },
  { label: "Lift & Side Doors", active: false },
  { label: "More Solutions", active: false },
]

export default function HighlightedSolutions() {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-[38px] py-[80px]">
        {/* Title and Solutions Grid */}
        <div className="flex gap-[60px]">
          <div className="w-[380px] flex-shrink-0">
            <h2 className="text-[80px] text-black font-normal leading-[75px] tracking-[-1.6px]">
              Highlighted<br />Solutions
            </h2>
          </div>

          {/* Solutions Categories Grid */}
          <div className="grid grid-cols-4 gap-x-[40px] gap-y-[50px] flex-1 pt-[22px]">
            {solutions.map((sol, i) => (
              <div key={i} className={`flex items-start gap-2 ${!sol.active ? 'opacity-20' : ''}`}>
                <div className="w-[13px] h-0 flex-shrink-0 mt-[10px]">
                  <img src={arrowRight} alt="" className="w-full" />
                </div>
                <span className="text-[20px] text-black font-medium w-[160px]">{sol.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product Carousel */}
        <div className="relative mt-[100px] flex items-center justify-center">
          {/* Left rotated image */}
          <div className="absolute -left-[100px] top-1/2 -translate-y-1/2 w-[521px] h-[516px] -rotate-[20deg] overflow-hidden opacity-60">
            <img src={project2} alt="" className="w-full h-full object-cover" />
          </div>

          {/* Center image */}
          <div className="relative z-10 w-[521px] h-[516px]">
            <img src={project1} alt="Window System" className="w-full h-full object-cover" />
          </div>

          {/* Right rotated image */}
          <div className="absolute -right-[100px] top-1/2 -translate-y-1/2 w-[521px] h-[516px] rotate-[20deg] overflow-hidden opacity-60">
            <img src={project3} alt="" className="w-full h-full object-cover" />
          </div>

          {/* Carousel navigation */}
          <div className="absolute left-[100px] top-1/2 -translate-y-1/2 w-[127px] h-[127px] cursor-pointer z-20">
            <img src={carouselLeft} alt="Previous" className="w-full h-full" />
          </div>
          <div className="absolute right-[100px] top-1/2 -translate-y-1/2 w-[127px] h-[127px] cursor-pointer z-20">
            <img src={carouselRight} alt="Next" className="w-full h-full" />
          </div>
        </div>

        {/* Brand name & CTA */}
        <div className="text-center mt-[60px]">
          <p className="text-[24px] text-black font-bold tracking-[-0.48px]">
            Custom Metal Windows &amp; Doors
          </p>
          <p className="text-[16px] text-black leading-[24px] mt-[20px] mx-auto w-[448px]">
            Custom Metal's thermally broken window and door systems are engineered for ultra-slim sightlines, outstanding structural strength, and superior energy efficiency.
          </p>
          <div className="mt-[30px] inline-flex items-center">
            <div className="bg-[#786344] h-[48px] flex items-center relative px-4">
              <div className="absolute left-[3px] top-[3px] w-[42px] h-[42px] border border-white" />
              <div className="absolute left-[23px] top-[13px] w-[2px] h-[21px] bg-white rounded-[10px]" />
              <span className="text-white text-[14px] font-bold tracking-[-0.28px] uppercase ml-[50px] pr-4">
                View our products
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
