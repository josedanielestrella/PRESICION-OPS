import Image from "next/image";
import vector from "@/components/img/Vector2.png";

const InfoAbout = () => {
  return (
    <section
      className="
        mx-auto w-full lg:w-[80vw] px-4
        flex flex-col md:flex-row
        justify-between
        items-start md:items-center
        gap-6 md:gap-0
      "
    >
      {/* Texto */}
      <section className="py-8 w-full md:w-1/2">
        <h1 className="font-semibold text-3xl md:text-4xl lg:text-[60px] leading-tight font-outfit">
          About <span className="bg-[#FECA39] px-2">Precision Ops.</span>
        </h1>
        <p className="mt-4 text-sm text-[#002F49] max-w-2xl">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
          nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat
          volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation
          ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
        </p>
      </section>

      {/* Flecha + botón */}
      <div
        className="
          w-full md:w-1/2
          flex flex-col sm:flex-row
          items-center
          justify-center md:justify-around
          gap-4 md:gap-10
          pb-6 md:pb-0
        "
      >
        <section className="flex justify-center sm:justify-end">
          <Image
            src={vector}
            alt="vector flecha"
            className="w-20 h-auto md:w-44 md:mr-4"
          />
        </section>

        <a
          href="#start"
          className="
            rounded-md bg-[#3B82F6]
            px-5 py-3
            text-sm font-semibold text-white
            shadow hover:brightness-105
            w-full sm:w-auto text-center
          "
        >
          START FREE TRIAL ↗
        </a>
      </div>
    </section>
  );
};

export default InfoAbout;
