export default function ReadyToStart() {
  return (
    <section className="bg-brand py-20 px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-white text-[68px] leading-[72px] tracking-[-1.36px] max-w-[420px] mb-10">
            Ready to Get Started?
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-brand-light text-black text-[14px] font-bold uppercase tracking-[-0.28px] px-8 py-3 hover:bg-brand-light/90 transition-colors"
          >
            <span className="w-[2px] h-[21px] bg-black rounded-[10px]" />
            CONTACT US
          </a>
        </div>

        <div className="mt-10 lg:mt-0 grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Mailing Address */}
          <div>
            <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px] mb-4">
              Mailing Address
            </p>
            <p className="text-white text-[14px] leading-[18px] tracking-[-0.14px] capitalize">
              188 jefferson st, suite 348
              <br />
              newark, nJ 07105
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px] mb-4">
              Navigation
            </p>
            <nav className="flex flex-col gap-[27px]">
              <a
                href="#"
                className="text-white text-[15px] tracking-[-0.3px] hover:opacity-70 transition-opacity"
              >
                Home
              </a>
              <a
                href="#"
                className="text-white text-[15px] tracking-[-0.3px] hover:opacity-70 transition-opacity"
              >
                Products
              </a>
              <a
                href="#"
                className="text-white text-[15px] tracking-[-0.3px] hover:opacity-70 transition-opacity"
              >
                Why custom metal?
              </a>
              <a
                href="#"
                className="text-white text-[15px] tracking-[-0.3px] hover:opacity-70 transition-opacity"
              >
                Portfolio
              </a>
              <a
                href="#"
                className="text-white text-[15px] tracking-[-0.3px] hover:opacity-70 transition-opacity"
              >
                Support
              </a>
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <div className="mb-8">
              <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px] mb-4">
                Please Call
              </p>
              <p className="text-white text-[14px] leading-[18px] tracking-[-0.14px]">
                (862) 343-9299
              </p>
            </div>
            <div className="mb-8">
              <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px] mb-4">
                Email
              </p>
              <p className="text-white text-[14px] leading-[18px] tracking-[-0.14px]">
                Info@custommetalwindows.com
              </p>
            </div>
            <div>
              <p className="text-white text-[16px] font-medium leading-[20px] tracking-[-0.16px] mb-4">
                Social
              </p>
              <div className="flex flex-col gap-5">
                <a
                  href="#"
                  className="flex items-center gap-2 text-white text-[14px] leading-[18px] tracking-[-0.14px] hover:opacity-70 transition-opacity"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="white"
                  >
                    <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
                  </svg>
                  Instagram
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-white text-[14px] leading-[18px] tracking-[-0.14px] hover:opacity-70 transition-opacity"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="white"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  Youtube
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-white text-[14px] leading-[18px] tracking-[-0.14px] hover:opacity-70 transition-opacity"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="white"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  Linkedin
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
