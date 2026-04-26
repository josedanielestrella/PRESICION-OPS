import { Zap, Box, Layers, Orbit, Hexagon } from "lucide-react";

export default function ClientsStrip() {
  return (
    <section className="w-full bg-[#FF6663] border-b-4 border-[#FFD234]">
      <div
        className="
          w-full flex flex-wrap md:flex-nowrap
          items-center
          justify-center md:justify-around
          gap-x-8 gap-y-4
          px-4 py-4 md:px-16 md:py-6
        "
      >
        {/* Boltshift */}
        <div className="flex items-center gap-3 text-white">
          <div className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-white flex items-center justify-center">
            <Zap className="w-4 h-4 md:w-5 md:h-5 text-[#FF6663]" strokeWidth={3} />
          </div>
          <span className="font-semibold text-sm sm:text-base md:text-lg">
            Boltshift
          </span>
        </div>

        {/* Lightbox */}
        <div className="flex items-center gap-3 text-white">
          <Box
            className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
            strokeWidth={2.4}
          />
          <span className="font-semibold text-sm sm:text-base md:text-lg">
            Lightbox
          </span>
        </div>

        {/* FeatherDev */}
        <div className="flex items-center gap-3 text-white">
          <Layers
            className="w-6 h-6 sm:w-7 sm:h-7 md:w-7 md:h-7"
            strokeWidth={2.4}
          />
          <span className="font-semibold text-sm sm:text-base md:text-lg">
            FeatherDev
          </span>
        </div>

        {/* Spherule */}
        <div className="flex items-center gap-3 text-white">
          <Orbit
            className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
            strokeWidth={2.4}
          />
          <span className="font-semibold text-sm sm:text-base md:text-lg">
            Spherule
          </span>
        </div>

        {/* GlobalBank */}
        <div className="flex items-center gap-3 text-white">
          <div className="relative">
            <Hexagon
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10"
              strokeWidth={2.4}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#FF6663] rotate-45"></div>
            </div>
          </div>
          <span className="font-semibold text-sm sm:text-base md:text-lg">
            GlobalBank
          </span>
        </div>
      </div>
    </section>
  );
}
