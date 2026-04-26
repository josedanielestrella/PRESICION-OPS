import { Outfit } from "next/font/google";

const Banner = () => {
  return (
    <section className="">
      <section className="w-full bg-[#002F49] text-white">
        <div className="mx-auto px-4 py-16 md:py-24">
          {/* Headline */}
          <h1 className="mx-auto max-w-4xl text-center text-4xl md:text-6xl font-semibold leading-[1.3] tracking-tight font-outfit">
            <div className="column-3">
              {/* 1ª línea */}
              <span className="inline-block">Precision Ops —</span>
              <br className="hidden md:block" />
              {/* 2ª línea */}
              <span className="inline-block">Where</span>{" "}
              <span className="align-baseline bg-[#FECA39] px-2 shadow-sm ">
                <span className="font-bold text-[#0e3247]">Business</span>
              </span>{" "}
              <span className="inline-block">Meets</span>
              <br className="hidden md:block" />
              <div className="relative mt-[4vh] ml-[27vh]">
                <span
                  aria-hidden
                  className="
                  pointer-events-none
                  absolute -left-30 top-1/2 -translate-y-1/2
                  hidden md:inline
                  rounded-full bg-[#F4D13D] px-3 py-1
                  text-sm font-semibold text-black shadow
                  after:content-[''] after:absolute after:-right-2 after:-top-5 after:-translate-y-3
                  after:border-y-10 after:border-y-transparent
                  after:border-l-10 after:border-l-[#F4D13D] after:-rotate-45
                "
                >
                  Stephan
                </span>
              </div>
              <div className="relative mt-[4vh] ml-[27vh]">
                <span
                  aria-hidden
                  className="
                  pointer-events-none
                  absolute right-0 top-[-20px] -translate-y-1/3
                  hidden md:inline
                  rounded-full bg-[#FF6B6F] px-4 py-2
                  text-sm font-semibold text-white shadow
                  after:content-[''] after:absolute after:right-26 after:-top-2 after:-translate-y-3
                  after:border-y-10 after:border-y-transparent
                  after:border-l-10 after:border-l-[#FF6B6F] after:-rotate-150
                  "
                >
                  John Doe
                </span>
              </div>
              {/* ===== Life + chip Stephan anclado ===== */}
              <span className="relative inline-block align-baseline">
                {/* Life */}
                <span className="bg-[#FF6B6F] px-2 shadow-sm">
                  <span className="font-bold text-white">Life</span>
                </span>
                <span className="font-semibold text-white">,</span>{" "}
                <span className="inline-block">Seamlessly.</span>
              </span>
            </div>
          </h1>

          {/* Subcopy */}
          <p className="mx-auto mt-6 max-w-2xl align-center justify-content text-base leading-relaxed text-white/80 md:text-lg">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
            nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat
            volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation
            ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
            consequat.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              href="#start"
              className="rounded-md bg-[#3B82F6] px-5 py-3 text-sm font-semibold text-white shadow hover:brightness-105"
            >
              START FREE TRIAL ↗
            </a>
            <a
              href="#how"
              className="rounded-md px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              HOW IT WORKS
            </a>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Banner;
