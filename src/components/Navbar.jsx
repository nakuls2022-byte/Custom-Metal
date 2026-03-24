const logoFull = "https://www.figma.com/api/mcp/asset/15111825-317e-4b19-a9e3-0656c3854f04"
const arrowDown = "https://www.figma.com/api/mcp/asset/f4c69e20-58a1-4e1e-88a9-34acfb4f9c12"

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="bg-[#fefefe] h-[70px] max-w-[1440px] mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <div className="h-[56px] w-[222px] flex-shrink-0">
          <img src={logoFull} alt="Custom Metal Windows & Doors" className="h-full w-full object-contain" />
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <a href="#" className="text-[15px] text-black tracking-[-0.3px] no-underline">HOME</a>
          <div className="flex items-center gap-1">
            <a href="#" className="text-[15px] text-black tracking-[-0.3px] no-underline">PRODUCTS</a>
            <img src={arrowDown} alt="" className="w-[18px] h-[18px]" />
          </div>
          <div className="flex items-center gap-1">
            <a href="#" className="text-[15px] text-black tracking-[-0.3px] no-underline uppercase">Why Custom Metal?</a>
            <img src={arrowDown} alt="" className="w-[18px] h-[18px]" />
          </div>
          <a href="#" className="text-[15px] text-black tracking-[-0.3px] no-underline">PORTFOLIO</a>
          <div className="flex items-center gap-1">
            <a href="#" className="text-[15px] text-black tracking-[-0.3px] no-underline uppercase">SUPPORT</a>
            <img src={arrowDown} alt="" className="w-[18px] h-[18px]" />
          </div>
        </div>

        {/* Contact Button */}
        <div className="bg-[#786344] h-[48px] flex items-center px-4 relative">
          <div className="absolute left-[3px] top-[3px] w-[42px] h-[42px] border border-white" />
          <div className="absolute left-[23px] top-[13px] w-[2px] h-[21px] bg-white rounded-[10px]" />
          <span className="text-white text-[14px] font-medium tracking-[-0.28px] uppercase ml-10">
            Contact
          </span>
        </div>
      </div>
    </nav>
  )
}
