import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";
import Image from "next/image";
import man1 from "@/components/img/man1.jpg";
import man2 from "@/components/img/man2.jpg";
import woman1 from "@/components/img/woman1.jpg";

const Testimonial = () => {
  return (
    <section className="w-full py-16 px-4 md:px-16 text-[#002F49] bg-white">
      <div className="mx-auto max-w-6xl">
        {/* CONTENEDOR QUE UNE AMARILLO + BARRA ROSA */}
        <div className="w-full max-w-6xl">
          {/* BLOQUE AMARILLO */}
          <div className="rounded-t-[6px] bg-[#FECA39] px-6 py-10 md:px-16 text-center shadow-md z-10 relative">
            <h3 className="font-medium text-xs md:text-sm uppercase font-lato">
              TESTIMONIALS
            </h3>
            <h2 className="mt-2 text-xl md:text-[28px] font-semibold">
              What Our Clients Say
            </h2>

            {/* Avatares */}
            <div className="mt-6 flex justify-center gap-3">
              <div className="h-full w-14 rounded-full border-2 border-[#FF595D] overflow-hidden">
                <Image
                  src={man2}
                  alt="Client 1"
                  className="h-[62px] w-full object-cover "
                />
              </div>
              <div className="h-[90px] w-16 rounded-full border-2 border-[#FF595D] overflow-hidden">
                <Image
                  src={man1}
                  alt="Client 2"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="h-[70px] w-14 rounded-full border-2 border-[#FF595D] overflow-hidden">
                <Image
                  src={woman1}
                  alt="Client 3"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* TEXTO + COMILLAS INLINE */}
            <div className="mx-auto w-full md:max-w-3xl overflow-hidden relative">
              <Image
                src={"/top.png"}
                alt="s"
                width={200}
                height={200}
                className="md:w-10 md:h-10 w-7 h-7 absolute   md:left-7 top-8 md:top-5"
              />
              <div className="px-4 mx-auto max-w-2xl  py-4 relative">
                <p className="mt-6  text-sm md:text-base leading-relaxed font-semibold">
                  Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                  diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                  aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
                  nostrud exerci tation ullamcorper suscipit lobortis nisl ut
                  aliquip ex ea commodo consequat.
                </p>
                <Image
                  src="/bottom.png"
                  alt="s"
                  width={200}
                  height={200}
                  className="md:w-10 md:h-10 w-7 h-7 absolute right-10 md:right-22 bottom-1 md:-bottom-0 z-20"
                />
              </div>
            </div>

            {/* NOMBRE + LOCATION */}
            <div className="mt-4">
              <h4 className="font-semibold">Name here</h4>
              <p className="text-sm italic opacity-80">Location</p>
            </div>

            {/* CONTROLES */}
            <div className="mt-6 flex justify-center gap-4 pb-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B82F6] text-white text-lg">
                {"<"}
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B82F6] text-white text-lg">
                {">"}
              </button>
            </div>
          </div>
          <div className="h-3 w-full rounded-b-[26px] bg-[#FF595D]" />
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
