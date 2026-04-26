// src/components/OurMissionSection.tsx
import Image from "next/image";

export default function OurMissionSection() {
  return (
    <section className="w-full py-20 bg-white relative overflow-hidden">
      {/* ICONO IZQUIERDO */}
      <div className="hidden md:block absolute left-0 bottom-0 -translate-y-1/2 w-32">
        <Image
          src="/left-star.png" // 👉 cambia por tu archivo real
          alt="Decor icon left"
          width={128}
          height={128}
        />
      </div>

      {/* ICONO DERECHO */}
      <div className="hidden md:block absolute right-0 top-1/4 -translate-y-1/2 w-32">
        <Image
          src="/right-star.png"
          alt="Decor icon right"
          width={128}
          height={128}
        />
      </div>

      {/* CONTENIDO CENTRAL */}
      <div className="max-w-4xl mx-auto text-center px-4">
        <p className="text-sm tracking-[0.2em] text-[#002F49] font-medium font-lato">
          OUR VALUES
        </p>

        <h2 className="text-3xl md:text-[28px] font-semibold mt-2 text-[#002F49] font-outfit">
          Our Mission
        </h2>

        <p className="mt-6 text-[#002F49] text-sm font-bold leading-relaxed">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
          nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat
          volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation
          ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
          Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse
          molestie consequat, vel illum dolore eu feugiat nulla facilisis at
          vero eros et accumsan et iusto odio dignissim qui blandit praesent
          luptatum zzril delenit augue duis dolore te feugait nulla facilisi.
        </p>
      </div>
    </section>
  );
}
