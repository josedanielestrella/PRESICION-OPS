import Image from "next/image";

export default function GalleryStrip() {
  return (
    <section className="w-full bg-white py-10">
      {/* Contenedor principal: 80% del viewport y altura fija */}
      <div className="mx-auto w-[80vw] flex gap-4 h-[355px]">
        {/* COLUMNA 1 – Foto izquierda (≈30%) */}
        <div className="basis-[30%] h-full">
          <Image
            src="/left-photo.png"
            alt="Main client"
            width={390}
            height={355}
            className="h-full w-full rounded-md object-cover"
          />
        </div>

        {/* COLUMNA 2 + 3 agrupadas (≈70%) */}
        <div className="flex basis-[70%] gap-4 h-full">
          {/* COLUMNA 2A – Amarillo vertical (≈10%) */}
          <div className="hidden md:block basis-[10%] h-full">
            <Image
              src="/middle-vertical.png"
              alt="Decorative block"
              width={90}
              height={355}
              className="h-full w-full rounded-md object-cover"
            />
          </div>

          {/* COLUMNA 2B – Foto arriba + barra azul abajo (≈55%) */}
          <div className="flex flex-col basis-[55%] h-full gap-4">
            {/* Foto superior (≈65% de esta columna) */}
            <div className="flex-[2] h-0">
              <Image
                src="/top-photo.png"
                alt="Team meeting"
                width={500}
                height={275}
                className="h-full w-full rounded-md object-cover"
              />
            </div>
            {/* Barra azul inferior (≈35% de esta columna) */}
            <div className="flex-1 h-0">
              <Image
                src="/blue-wide.png"
                alt="Blue bar"
                width={400}
                height={110}
                className="h-full w-full rounded-md object-cover"
              />
            </div>
          </div>

          {/* COLUMNA 3 – 3 bloques (≈35%) */}
          <div className="flex flex-col basis-[35%] h-full gap-4">
            <div className="flex-1 h-0">
              <Image
                src="/blue-small.png"
                alt="Blue card"
                width={160}
                height={45}
                className="h-full w-full rounded-md object-cover"
              />
            </div>
            <div className="flex-1 h-0">
              <Image
                src="/yellow-small.png"
                alt="Yellow card"
                width={160}
                height={45}
                className="h-full w-full rounded-md object-cover"
              />
            </div>
            <div className="flex-1 h-0">
              <Image
                src="/red-small.png"
                alt="Red card"
                width={160}
                height={45}
                className="h-full w-full rounded-md object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
