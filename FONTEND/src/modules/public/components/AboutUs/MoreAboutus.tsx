// components/AboutUs.tsx
import Image from "next/image";

export default function MoreAboutUs() {
  return (
    <section className="w-full flex justify-center py-12 bg-white lg:h-[70vh]">
      <div className="w-[80%]  rounded-3xl bg-white shadow-md overflow-hidden h-full">
        {/* Contenido principal */}
        <div className="flex flex-col md:flex-row h-[98%]">
          {/* Imagen izquierda */}
          <div className="relative w-full md:w-1/2  md:h-auto">
            <Image
              src="/moreabout.jpg" // <-- cambia esta ruta
              alt="Our team"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Texto derecha */}
          <div className="w-full md:w-1/2 bg-[#E6F0FF] px-10 py-8 flex flex-col justify-center">
            <span className="text-xs font-semibold tracking-[0.2em] text-slate-700 uppercase font-lato">
              About
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 font-outfit">
              About Us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
              nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam
              erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci
              tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
              consequat.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
              nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam
              erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci
              tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
              consequat.
            </p>
          </div>
        </div>

        {/* Franja roja inferior */}
        <div className="h-3 bg-[#FF6663] rounded-b-3xl" />
      </div>
    </section>
  );
}
