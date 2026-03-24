import Image from "next/image";

const logoSymbol =
  "https://www.figma.com/api/mcp/asset/5ecb3e7c-28f4-4f14-9787-f303b60367bc";

export default function About() {
  return (
    <section className="relative py-20 px-10 overflow-hidden">
      {/* Logo symbol watermark */}
      <div className="absolute right-0 top-0 w-[393px] h-[641px] opacity-5 pointer-events-none">
        <Image
          src={logoSymbol}
          alt=""
          fill
          className="object-contain"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left column */}
          <div className="lg:w-1/2">
            <h2 className="text-[80px] leading-[75px] tracking-[-1.6px] mb-4">
              CUSTOM METAL
            </h2>
            <p className="text-[34px] font-medium tracking-[-0.68px] opacity-20 mb-10">
              About
            </p>
            <p className="text-[18px] font-medium leading-normal max-w-[372px] mb-12">
              With over 30 years of expertise, we deliver precision-engineered
              systems In steel, stainless steel, bronze, and aluminium to meet
              the highest standards in fenestration.
            </p>

            {/* Phone */}
            <div className="flex items-center gap-3 mb-16">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span className="text-[18px] tracking-[-0.36px]">
                (862) 343-9299
              </span>
            </div>

            {/* Feature list */}
            <div className="space-y-0">
              <div className="flex items-center gap-4 py-4 border-t border-black/10">
                <svg
                  width="13"
                  height="7"
                  viewBox="0 0 13 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M0 3.5h11M8 0.5l3 3-3 3" />
                </svg>
                <span className="text-[20px] font-medium">
                  Classic or Modern Styling
                </span>
              </div>
              <div className="flex items-center gap-4 py-4 border-t border-black/10">
                <svg
                  width="13"
                  height="7"
                  viewBox="0 0 13 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M0 3.5h11M8 0.5l3 3-3 3" />
                </svg>
                <span className="text-[20px] font-medium">Impact Rated</span>
              </div>
              <div className="flex items-center gap-4 py-4 border-t border-black/10">
                <svg
                  width="13"
                  height="7"
                  viewBox="0 0 13 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M0 3.5h11M8 0.5l3 3-3 3" />
                </svg>
                <span className="text-[20px] font-medium">
                  Thermally Broken
                </span>
              </div>
              <div className="flex items-center gap-4 py-4 border-t border-black/10">
                <svg
                  width="13"
                  height="7"
                  viewBox="0 0 13 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M0 3.5h11M8 0.5l3 3-3 3" />
                </svg>
                <span className="text-[20px] font-medium">
                  Slender Sight Lines
                </span>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:w-1/2">
            <div className="mt-[100px]">
              <p className="text-[18px] font-medium mb-6">
                Headquartered in the USA,
              </p>
              <p className="text-[18px] leading-[26px] max-w-[347px] mb-12">
                Our extensive network of installation partners spans the United
                States and Canada, ensuring seamless service nationwide. Our
                mission is to empower homeowners and builders with sustainable,
                high-performance custom metal windows and doors that enhance
                energy efficiency and architectural appeal.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-brand text-white text-[14px] font-bold uppercase tracking-[-0.28px] px-8 py-3 hover:bg-brand/90 transition-colors"
              >
                <span className="w-[2px] h-[21px] bg-white rounded-[10px]" />
                CONTACT US
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
