const img1 = "https://www.figma.com/api/mcp/asset/f4c5096a-98fb-43db-9248-64c97ab3feb1"
const img2 = "https://www.figma.com/api/mcp/asset/6775617b-1ca6-4b45-8273-7efec519fed7"
const img3 = "https://www.figma.com/api/mcp/asset/3ce2fc16-66d1-4a68-bdd3-1a65cb01a5a8"
const img4 = "https://www.figma.com/api/mcp/asset/55c754f3-c553-4f14-8e04-4582177ca358"
const img5 = "https://www.figma.com/api/mcp/asset/3e4cefaf-75ca-4231-b633-80ab2e297274"
const img6 = "https://www.figma.com/api/mcp/asset/2af0eaf6-d1d8-431e-98f7-6fc9004368fe"

const projectsRow1 = [
  {
    img: img1,
    desc: "Thermal Bronze Folding Doors with patina finish, low iron glazing, low-profile threshold",
    w: "465px",
    h: "390px",
  },
  {
    img: img2,
    desc: "Thermal Steel French Doors, Sidelites and Transoms with TDL muntins, thermally broken mullions, powder coat finish",
    w: "442px",
    h: "390px",
  },
  {
    img: img3,
    desc: "Thermal Stainless Steel French Doors, Sidelites and Transoms with TDL muntins, thermally broken mullions, powder coat finish, low-profile thresholds",
    w: "468px",
    h: "390px",
  },
]

const projectsRow2 = [
  {
    img: img4,
    desc: "Thermal Stainless Steel French Doors with SDL muntins, powder coat finish, low profile threshold",
    w: "465px",
    h: "370px",
  },
  {
    img: img5,
    desc: "Thermal Steel French Doors & Fixed with SDL muntins, thermally broken mullions, powder coat finish.",
    w: "442px",
    h: "370px",
  },
  {
    img: img6,
    desc: "Thermal Stainless Steel French Doors, Sidelites and Transoms with TDL muntins, thermally broken mullions, powder coat finish, low-profile thresholds",
    w: "468px",
    h: "370px",
  },
]

export default function HighlightedProjects() {
  return (
    <section className="w-full border-t border-[#ccc]">
      <div className="max-w-[1440px] mx-auto px-[38px] py-[68px]">
        {/* Header */}
        <div className="flex gap-[60px] items-start">
          <h2 className="text-[80px] text-black font-normal leading-[89px] tracking-[-1.6px] w-[588px] flex-shrink-0">
            Highlighted Projects
          </h2>
          <div className="pt-[19px]">
            <p className="text-[18px] text-black font-medium w-[516px]">
              Custom Metal Windows &amp; Doors offers bespoke craftsmanship that blends timeless elegance with modern design.
            </p>
            <p className="text-[18px] text-black leading-[26px] mt-[20px] w-[492px]">
              Fully customizable materials, profiles, finishes, and glazing ensure seamless integration across luxury homes, commercial spaces, and contemporary architecture.
            </p>
          </div>
        </div>

        {/* Projects Grid Row 1 */}
        <div className="flex gap-[11px] mt-[50px]">
          {projectsRow1.map((p, i) => (
            <div key={i} className="flex-1">
              <div className="w-full h-[390px] overflow-hidden bg-[#d9d9d9]">
                <img src={p.img} alt="" className="w-full h-full object-cover" />
              </div>
              <p className="text-[17px] text-black font-medium leading-[20px] mt-[14px] max-w-[400px]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Projects Grid Row 2 */}
        <div className="flex gap-[11px] mt-[60px]">
          {projectsRow2.map((p, i) => (
            <div key={i} className="flex-1">
              <div className="w-full h-[370px] overflow-hidden bg-[#d9d9d9]">
                <img src={p.img} alt="" className="w-full h-full object-cover" />
              </div>
              <p className="text-[17px] text-black font-medium leading-[20px] mt-[14px] max-w-[408px]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-[60px]">
          <div className="inline-flex items-center">
            <div className="bg-[#786344] h-[48px] flex items-center relative px-4">
              <div className="absolute left-[3px] top-[3px] w-[42px] h-[42px] border border-white" />
              <div className="absolute left-[23px] top-[13px] w-[2px] h-[21px] bg-white rounded-[10px]" />
              <span className="text-white text-[14px] font-bold tracking-[-0.28px] uppercase ml-[50px] pr-4">
                View More Projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
