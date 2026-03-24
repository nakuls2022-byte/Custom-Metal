export default function ReadyToStart() {
  return (
    <section className="bg-[#786344] w-full">
      <div className="max-w-[1440px] mx-auto px-[70px] py-[92px] flex justify-between items-start">
        {/* Left: Heading + CTA */}
        <div className="w-[420px]">
          <h2 className="text-white text-[68px] font-normal leading-[72px] tracking-[-1.36px]">
            Ready to Get Started?
          </h2>
          <div className="mt-[30px] bg-[#f0e8db] h-[48px] w-[179px] flex items-center relative">
            <div className="absolute left-[3px] top-[3px] w-[42px] h-[42px] border border-black" />
            <div className="absolute left-[23px] top-[13px] w-[2px] h-[21px] bg-black rounded-[10px]" />
            <span className="text-black text-[14px] font-bold tracking-[-0.28px] ml-[46px]">
              CONTACT US
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px]">Navigation</p>
          <div className="mt-[26px] flex flex-col gap-[27px]">
            {["Home", "Products", "Why custom metal?", "Portfolio", "Support"].map((item) => (
              <a key={item} href="#" className="text-white text-[15px] tracking-[-0.3px] no-underline hover:opacity-80">
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Mailing & Contact */}
        <div>
          <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px]">Mailing Address</p>
          <p className="text-white text-[14px] leading-[18px] tracking-[-0.14px] mt-[6px] capitalize">
            188 jefferson st, suite 348<br />newark, nJ 07105
          </p>

          <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px] mt-[40px]">Please Call</p>
          <p className="text-white text-[14px] leading-[18px] tracking-[-0.14px] mt-[6px]">(862) 343-9299</p>

          <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px] mt-[40px]">Email</p>
          <p className="text-white text-[14px] leading-[18px] tracking-[-0.14px] mt-[6px]">Info@custommetalwindows.com</p>
        </div>

        {/* Social */}
        <div>
          <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px]">Social</p>
          <div className="mt-[16px] flex flex-col gap-[20px]">
            <SocialLink icon="instagram" label="Instagram" />
            <SocialLink icon="youtube" label="Youtube" />
            <SocialLink icon="linkedin" label="Linkedin" />
          </div>
        </div>
      </div>
    </section>
  )
}

const socialIcons = {
  instagram: "https://www.figma.com/api/mcp/asset/58478d10-28b3-418e-ad42-3f416abae801",
  youtube: "https://www.figma.com/api/mcp/asset/5e54aa7c-4bbc-487b-ade9-1385762647a8",
  linkedin: "https://www.figma.com/api/mcp/asset/7339b7e4-ddbd-436f-af2e-b2052a15d711",
}

function SocialLink({ icon, label }) {
  return (
    <a href="#" className="flex items-center gap-[7px] no-underline">
      <img src={socialIcons[icon]} alt="" className="w-[20px] h-[20px]" />
      <span className="text-white text-[14px] leading-[18px] tracking-[-0.14px]">{label}</span>
    </a>
  )
}
