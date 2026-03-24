import Image from "next/image";

const logoUrl =
  "https://www.figma.com/api/mcp/asset/a14b3015-7f79-4e16-9ec4-8fce285da02b";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fefefe] h-[70px] flex items-center justify-between px-6 lg:px-10">
      <div className="flex items-center">
        <Image
          src={logoUrl}
          alt="Custom Metal Windows & Doors"
          width={222}
          height={56}
          className="object-contain"
          priority
        />
      </div>

      <nav className="hidden lg:flex items-center gap-8">
        <a
          href="#"
          className="text-[15px] text-black tracking-[-0.3px] hover:opacity-70 transition-opacity"
        >
          HOME
        </a>
        <button className="flex items-center gap-1 text-[15px] text-black tracking-[-0.3px] hover:opacity-70 transition-opacity">
          PRODUCTS
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <button className="flex items-center gap-1 text-[15px] text-black tracking-[-0.3px] uppercase hover:opacity-70 transition-opacity">
          Why Custom Metal?
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <a
          href="#"
          className="text-[15px] text-black tracking-[-0.3px] hover:opacity-70 transition-opacity"
        >
          PORTFOLIO
        </a>
        <button className="flex items-center gap-1 text-[15px] text-black tracking-[-0.3px] uppercase hover:opacity-70 transition-opacity">
          SUPPORT
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </nav>

      <div className="flex items-center">
        <a
          href="#contact"
          className="bg-brand text-white text-[14px] font-bold uppercase tracking-[-0.28px] px-8 py-3 flex items-center gap-3 hover:bg-brand/90 transition-colors"
        >
          <span className="w-[2px] h-[21px] bg-white rounded-[10px]" />
          Contact
        </a>
      </div>
    </header>
  );
}
