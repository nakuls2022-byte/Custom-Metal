export default function Footer() {
  return (
    <footer className="bg-brand py-6 px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-white text-[14px] leading-[18px] tracking-[-0.14px] capitalize">
          &copy; custom metal windows &amp; doors &ndash; all rights reserved
        </p>
        <div className="flex gap-4 text-white text-[14px] leading-[18px] tracking-[-0.14px]">
          <a href="#" className="hover:opacity-70 transition-opacity">
            Sitemap
          </a>
          <span>|</span>
          <a href="#" className="hover:opacity-70 transition-opacity">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#" className="hover:opacity-70 transition-opacity">
            Terms
          </a>
          <span>|</span>
          <a href="#" className="hover:opacity-70 transition-opacity">
            Warranty
          </a>
          <span>|</span>
          <a href="#" className="hover:opacity-70 transition-opacity">
            Career
          </a>
        </div>
      </div>
    </footer>
  );
}
