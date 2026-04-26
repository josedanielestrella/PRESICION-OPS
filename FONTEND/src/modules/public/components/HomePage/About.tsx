import Image from "next/image";
import { MdManageAccounts } from "react-icons/md";
import woman from "@/components/img/woman.jpg";
import { LuFolderCog } from "react-icons/lu";
import { IoMdArrowForward } from "react-icons/io";
import Group from "@/components/img/Group.png";

const About = () => {
  return (
    <section className="bg-white py-16  md:px-4">
      <div className="mx-auto md:max-w-7xl px-4 grid grid-cols-1 gap-10 md:grid-cols-2 items-start">
        <section className="pt-4">
          <div className="mb-8">
            <h3 className="text-[#FECA39] font-medium font-lato uppercase tracking-[0.25em]">
              About
            </h3>
            <h2 className=" mt-2 text-black font-semibold leading-[1.05] text-xl md:text-2xl capitalize font-outfit">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
              nonummy nibh
            </h2>
            <p className="mt-4 font-normal text-sm leading-[20px] md:text-sm text-gray-600">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
              nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam
              erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci
              tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
              consequat. Duis autem vel eum iriure dolor in hendrerit in
              vulputate
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex space-x-4">
              <div className="bg-[#FECA39] rounded-full w-[54px] h-[54px] items-center flex justify-center">
                <MdManageAccounts className="w-[32px] h-[32px] text-[#002F49]" />
              </div>
              <div className="">
                <h3 className="font-semibold text-base leading-[24px]">
                  Lorem ipsum dolor sit amet
                </h3>
                <p className="text-sm font-normal leading-[24px]">
                  Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
                </p>
              </div>
            </div>

            <div className="bg-[#D5D7DD80] w-full h-[1px]" />

            <div className="flex">
              <div className="bg-[#FECA39] rounded-full w-[54px] h-[54px] items-center flex justify-center">
                <LuFolderCog className="w-[32px] h-[32px] text-[#002F49]" />
              </div>
              <div className="ml-[17px]">
                <h3 className="font-semibold text-base leading-[24px]">
                  Lorem ipsum dolor sit amet
                </h3>
                <p className="text-sm font-normal leading-[24px]">
                  Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 px-3">
              <button className=" flex space-x-4 py-3 px-4 rounded-md items-center justify-between font-inter bg-[#3B82F6]  text-white hover:brightness-105 cursor-pointer">
                <span className="uppercase">read more</span>
                <IoMdArrowForward className="" size={25} />
              </button>
            </div>
          </div>
        </section>

        <section className="mt-8 md:mt-0 flex justify-center md:justify-end">
          <div className="relative inline-block">
            {/* imagen*/}
            <div className="relative overflow-hidden rounded-xl shadow-md">
              <Image src={woman} alt="" className="w-[650px] h-[498px]" quality={100} />
            </div>
            {/* icono  */}
            <div className="absolute -top-[56px] -left-[50px]  quality={100} ">
              <Image src={Group} alt="" />
            </div>
            <div className="absolute top-0 right-0 max-w-[190px] rounded-l-lg bg-[#002F49] px-5 py-4 text-white text-sm leading-snug shadow-lg border-3">
              <div className="text-2xl font-bold">20K+</div>
              <div className="mt-1 text-[11px] text-white/85">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              </div>
            </div>

            <div className="absolute bottom-0 left-0 max-w-[190px] rounded-r-lg rounded-br-lg bg-[#002F49] px-5 py-4 text-white text-sm leading-snug shadow-lg border-3">
              <div className="text-2xl font-bold">20K+</div>
              <div className="mt-1 text-[11px] text-white/85">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default About;
