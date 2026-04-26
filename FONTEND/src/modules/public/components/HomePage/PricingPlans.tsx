import Image from "next/image";
import { IoMdArrowForward } from "react-icons/io";

interface CardData {
  id: number;
  title?: string;
  price?: number;
  time?: string;
  text?: string;
  list?: string[];
  featured?: boolean;
}

const cards: CardData[] = [
  {
    id: 1,
    title: "BASIC",
    price: 19,
    time: "month",
    text: "Startups & solopreneurs",
    list: [
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
    ],
  },
  {
    id: 2,
    title: "PRO",
    price: 39,
    time: "month",
    text: "Growing business",
    featured: true,
    list: [
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
    ],
  },
  {
    id: 3,
    title: "ENTERPRISE",
    price: 79,
    time: "month",
    text: "Large organizations",
    list: [
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
      "Lorem ipsum dolor sit amet, consectetur",
    ],
  },
];

const PricingPlans: React.FC = () => {
  return (
    <section className="bg-white py-16 md:px-16 md:px-4">
      <div className="mx-auto w-full md:max-w-7xl px-16 md:px-4">
        <section className="flex flex-col items-center text-center">
          <h3 className="text-[#FECA39] font-medium font-lato uppercase ">
            SUBSCRIPTION PLANS
          </h3>
          <h2 className=" mt-2 text-black font-semibold  text-xl md:text-[28px] capitalize">
            Pricing & Plans
          </h2>
          <div className="w-full md:w-[60%]">
            <p className="mt-4 font-normal text-sm leading-[20px] text-gray-600 ">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
              nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam
              erat volutpat. Ut wisi enim ad minim venia
            </p>
          </div>
        </section>

        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((plan) => {
            const isFeatured = plan.featured;

            return (
              <div
                key={plan.id}
                className={[
                  "relative rounded-sm border overflow-hidden",
                  "transition-all duration-200 ease-out",
                  "hover:-translate-y-2 hover:scale-[1.08] hover:shadow-xl hover:z-10",
                  isFeatured
                    ? "border-transparent shadow-lg"
                    : "border-[#E0E6FF] shadow-md",
                  isFeatured
                    ? "bg-[#002F49] text-white"
                    : "bg-[#E9F2FF] text-black",
                ].join(" ")}
              >
                <div
                  className={[
                    "px-4 pt-8 ",
                    isFeatured ? "flex justify-between" : "",
                  ].join(" ")}
                >
                  <div>
                    <h3
                      className={[
                        "text-xs font-semibold tracking-[0.25em] uppercase",
                        isFeatured ? "text-[#FECA39]" : "text-gray-500",
                      ].join(" ")}
                    >
                      {plan.title}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-1">
                      <span
                        className={[
                          "text-3xl font-bold font-lato",
                          isFeatured ? "text-[#FECA39]" : "text-black",
                        ].join(" ")}
                      >
                        ${plan.price}
                      </span>
                      <span
                        className={[
                          "text-sm",
                          isFeatured ? "text-[#FECA39]" : "text-gray-500",
                        ].join(" ")}
                      >
                        /{plan.time}
                      </span>
                    </div>

                    <p
                      className={[
                        "mt-1 text-sm mb-3",
                        isFeatured ? "text-white" : "text-black",
                      ].join(" ")}
                    >
                      {plan.text}
                    </p>
                  </div>
                  {isFeatured && (
                    <div className="flex items-end">
                      <Image
                        alt={plan.title!}
                        width={500}
                        height={500}
                        src={"/vector-arrow.png"}
                        className="w-26 h-16"
                      />
                    </div>
                  )}
                </div>

                <div
                  className={[
                    "px-6 pt-8 pb-6 flex flex-col",
                    isFeatured
                      ? "bg-[#002F49] text-white"
                      : "bg-white text-gray-800",
                  ].join(" ")}
                >
                  {plan.list && plan.list.length > 0 && (
                    <ul className="space-y-2">
                      {plan.list.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <span className="mt-1 mb-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#F6B816] text-[11px] text-[#002F49]">
                            ✓
                          </span>
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-16">
                    <button
                      className={[
                        "uppercase flex w-full py-3 px-4 rounded-md items-center justify-center font-inter font-semibold cursor-pointer transition-colors",
                        isFeatured
                          ? "bg-[#3B82F6] text-white hover:brightness-105"
                          : "bg-[#FECA39] text-[#002F49] hover:brightness-105",
                      ].join(" ")}
                    >
                      get started
                      <IoMdArrowForward className="ml-2" size={20} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
};

export default PricingPlans;
