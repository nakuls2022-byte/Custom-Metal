import Image from "next/image";

const solutionImages = [
  "https://www.figma.com/api/mcp/asset/9cce4c34-02b0-44c3-91cc-0b65cd77b962",
  "https://www.figma.com/api/mcp/asset/65abc25c-c33c-4dc0-8d2f-90648d4850c6",
  "https://www.figma.com/api/mcp/asset/72f0f510-245c-47a7-af74-1ce085d06520",
];

const solutions = [
  { label: "Thermal Metal Windows", active: true },
  { label: "Historic Landmarks Windows", active: false },
  { label: "Impact Rated Windows & Doors", active: false },
  { label: "Slender Metal Window Walls", active: false },
  { label: "University Series Windows", active: false },
  { label: "Lift & Side Doors", active: false },
  { label: "More Solutions", active: false },
];

export default function HighlightedSolutions() {
  return (
    <section className="py-20 px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Title */}
        <div className="mb-12">
          <h2 className="text-[80px] leading-[75px] tracking-[-1.6px]">
            Highlighted
          </h2>
          <h2 className="text-[80px] leading-[75px] tracking-[-1.6px]">
            Solutions
          </h2>
        </div>

        {/* Solutions navigation */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-12 gap-y-6 mb-16">
          {solutions.map((solution) => (
            <div
              key={solution.label}
              className={`flex items-center gap-3 ${
                solution.active ? "opacity-100" : "opacity-20"
              }`}
            >
              <svg
                width="13"
                height="7"
                viewBox="0 0 13 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="shrink-0"
              >
                <path d="M0 3.5h11M8 0.5l3 3-3 3" />
              </svg>
              <span className="text-[20px] font-medium">{solution.label}</span>
            </div>
          ))}
        </div>

        {/* Image carousel */}
        <div className="relative flex items-center justify-center gap-6 mb-12">
          {/* Left arrow */}
          <button
            className="shrink-0 w-[127px] h-[127px] flex items-center justify-center"
            aria-label="Previous solution"
          >
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              stroke="black"
              strokeWidth="1"
            >
              <circle cx="30" cy="30" r="29" />
              <path d="M35 20l-10 10 10 10" />
            </svg>
          </button>

          {/* Images */}
          <div className="flex gap-4 overflow-hidden">
            {solutionImages.map((img, i) => (
              <div
                key={i}
                className={`relative w-[521px] h-[516px] shrink-0 ${
                  i === 0
                    ? ""
                    : i === 1
                      ? "-rotate-[20deg] origin-center"
                      : "rotate-[20deg] origin-center"
                }`}
              >
                <Image
                  src={img}
                  alt={`Solution image ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button
            className="shrink-0 w-[127px] h-[127px] flex items-center justify-center"
            aria-label="Next solution"
          >
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              stroke="black"
              strokeWidth="1"
            >
              <circle cx="30" cy="30" r="29" />
              <path d="M25 20l10 10-10 10" />
            </svg>
          </button>
        </div>

        {/* Bottom text */}
        <div className="text-center mb-8">
          <p className="text-[24px] font-bold tracking-[-0.48px] mb-4">
            Custom Metal Windows &amp; Doors
          </p>
          <p className="text-[16px] leading-[24px] max-w-[448px] mx-auto mb-8">
            Custom Metal&apos;s thermally broken window and door systems are
            engineered for ultra-slim sightlines, outstanding structural
            strength, and superior energy efficiency.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-3 bg-brand text-white text-[14px] font-bold uppercase tracking-[-0.28px] px-8 py-3 hover:bg-brand/90 transition-colors"
          >
            <span className="w-[2px] h-[21px] bg-white rounded-[10px]" />
            View our products
          </a>
        </div>
      </div>
    </section>
  );
}
