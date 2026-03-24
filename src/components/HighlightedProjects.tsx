import Image from "next/image";

const projectImages = {
  row1: [
    "https://www.figma.com/api/mcp/asset/1694a71c-c177-46e8-9805-947d8eced677",
    "https://www.figma.com/api/mcp/asset/d14fd19c-848b-4486-9dd5-94a1838acc8a",
    "https://www.figma.com/api/mcp/asset/8107aa44-c97f-461c-a9ee-4edc620454dc",
  ],
  row2: [
    "https://www.figma.com/api/mcp/asset/2c6349b0-0825-4092-9848-07a7e10f3e00",
    "https://www.figma.com/api/mcp/asset/acab21a5-e2b5-48ff-b062-d24e2ffe3735",
    "https://www.figma.com/api/mcp/asset/04a20101-5ce8-4ada-b485-bcb2f301d73c",
  ],
};

const projectDescriptions = {
  row1: [
    "Thermal Bronze Folding Doors with patina finish, low iron glazing, low-profile threshold",
    "Thermal Steel French Doors, Sidelites and Transoms with TDL muntins, thermally broken mullions, powder coat finish",
    "Thermal Stainless Steel French Doors, Sidelites and Transoms with TDL muntins, thermally broken mullions, powder coat finish, low-profile thresholds",
  ],
  row2: [
    "Thermal Stainless Steel French Doors with SDL muntins, powder coat finish, low profile threshold",
    "Thermal Steel French Doors & Fixed with SDL muntins, thermally broken mullions, powder coat finish.",
    "Thermal Stainless Steel French Doors, Sidelites and Transoms with TDL muntins, thermally broken mullions, powder coat finish, low-profile thresholds",
  ],
};

export default function HighlightedProjects() {
  return (
    <section className="py-20 px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Title row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-16">
          <h2 className="text-[80px] leading-[89px] tracking-[-1.6px] max-w-[588px]">
            Highlighted Projects
          </h2>
          <div className="lg:max-w-[516px] mt-6 lg:mt-4">
            <p className="text-[18px] font-medium mb-2">
              Custom Metal Windows &amp; Doors offers bespoke craftsmanship that
              blends timeless elegance with modern design.
            </p>
            <p className="text-[18px] leading-[26px]">
              Fully customizable materials, profiles, finishes, and glazing
              ensure seamless integration across luxury homes, commercial spaces,
              and contemporary architecture.
            </p>
          </div>
        </div>

        {/* Project grid - Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {projectImages.row1.map((img, i) => (
            <div key={i}>
              <div className="relative h-[390px] w-full bg-[#d9d9d9]">
                <Image
                  src={img}
                  alt={projectDescriptions.row1[i]}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Row 1 descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {projectDescriptions.row1.map((desc, i) => (
            <p key={i} className="text-[17px] font-medium leading-[20px]">
              {desc}
            </p>
          ))}
        </div>

        {/* Project grid - Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {projectImages.row2.map((img, i) => (
            <div key={i}>
              <div className="relative h-[370px] w-full bg-[#d9d9d9]">
                <Image
                  src={img}
                  alt={projectDescriptions.row2[i]}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {projectDescriptions.row2.map((desc, i) => (
            <p key={i} className="text-[17px] font-medium leading-[20px]">
              {desc}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-3 bg-brand text-white text-[14px] font-bold uppercase tracking-[-0.28px] px-8 py-3 hover:bg-brand/90 transition-colors"
          >
            <span className="w-[2px] h-[21px] bg-white rounded-[10px]" />
            View More Projects
          </a>
        </div>
      </div>
    </section>
  );
}
