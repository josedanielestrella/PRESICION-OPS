import img1 from "@/components/img/Image.png";
import img2 from "@/components/img/Image2.png";
import img3 from "@/components/img/Image3.png";
import img4 from "@/components/img/Image4.png";
import Image from "next/image";

interface TeamData {
  id: number;
  name?: string;
  desc?: string;
  img?: any;
}

const team: TeamData[] = [
  {
    id: 1,
    name: "Lorem ipsum",
    desc: "Lorem ipsum dolor sit amet",
    img: img1,
  },
  {
    id: 2,
    name: "Lorem ipsum",
    desc: "Lorem ipsum dolor sit amet",
    img: img2,
  },
  {
    id: 3,
    name: "Lorem ipsum",
    desc: "Lorem ipsum dolor sit amet",
    img: img3,
  },
  {
    id: 4,
    name: "Lorem ipsum",
    desc: "Lorem ipsum dolor sit amet",
    img: img4,
  },
];

const Team = () => {
  return (
    <section className="mx-auto  lg:w-[80vw] bg-white py-16 px-16 md:px-4">
      <div className="border-y border-gray-200 py-4">
        <div className="mx-auto  flex flex-col md:flex-row items-center justify-between gap-6">
          {team.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 min-w-[180px]"
            >
              <div className="h-14 w-14 rounded-full overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.name ?? "Team member"}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  {item.name}
                </h3>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
