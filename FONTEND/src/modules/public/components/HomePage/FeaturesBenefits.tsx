import { IoMdArrowForward } from "react-icons/io";
import Device from "@/components/img/Frame 1 (1).png";
import Image from "next/image";

const FeaturesBenefits = () => {
  return (
    <section className="bg-[#002F49] text-white py-16">
      <div className="mx-auto max-w-7xl px-16 md:px-4">
        {/* HEADER */}
        <section className="flex flex-col md:flex-row md:justify-between gap-6">
          <div>
            <h3 className="text-[#FECA39] text-base uppercase tracking-[0.25em] font-lato">
              precision ops
            </h3>
            <h2 className="mt-2 text-white font-semibold leading-[1.2] text-xl md:text-[28px] capitalize font-outfit">
              Features & Benefits
            </h2>
            <p className="mt-4 font-normal text-sm leading-[20px]  text-white w-full md:w-[516px]">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
              nonummy nibh euismod Ut wisi enim ad minim venia
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex flex-wrap items-center gap-4">
            <button className="flex py-4 px-4 space-x-2 rounded-md items-center justify-between bg-[#3B82F6] text-white hover:brightness-105 cursor-pointer">
              <span className="uppercase ">get started</span>
              <IoMdArrowForward size={20} />
            </button>
          </div>
        </section>

        {/* CARDS */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* CARD 1 */}
          <div className="bg-white rounded-xl overflow-hidden shadow-md flex flex-col px-4 ">
            <div className="pt-10 px-6 pb-4">
              <h3 className="text-black font-semibold leading-[1.2] text-xl capitalize">
                Lorem ipsum dolor sit amet
              </h3>
              <p className="mt-4 font-normal text-sm leading-[20px] text-black">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi
              </p>
            </div>
            <Image src={Device} alt="Device" className="w-full h-auto" />
          </div>

          {/* CARD 2 */}
          <div className="bg-white rounded-xl overflow-hidden shadow-md flex flex-col px-4">
            <div className="pt-10 px-6 pb-4">
              <h3 className="text-black font-semibold leading-[1.2] text-xl capitalize">
                Lorem ipsum dolor sit amet
              </h3>
              <p className="mt-4 font-normal text-sm leading-[20px] text-black">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi
              </p>
            </div>
            <Image src={Device} alt="Device" className="w-full h-auto" />
          </div>
        </section>
      </div>
    </section>
  );
};

export default FeaturesBenefits;
