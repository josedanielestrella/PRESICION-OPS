import Testimonial from "@/modules/public/components/HomePage/Testimonial";
import Image from "next/image";
import vector from "@/components/img/Vector2.png";
import InfoAbout from "@/modules/public/components/AboutUs/InfoAbout";
import Team from "@/modules/public/components/AboutUs/Team";
import GalleryStrip from "@/modules/public/components/AboutUs/GalleryStrip";
import ClientsStrip from "@/modules/public/components/AboutUs/ClientTrip";
import MoreAboutUs from "@/modules/public/components/AboutUs/MoreAboutus";
import OurMissionSection from "@/modules/public/components/AboutUs/OurMission";

const AboutUs = () => {
  return (
    <section className="py-8 md:py-16 ">
      <InfoAbout />
      <Team />
      <GalleryStrip />
      <OurMissionSection/>
      <MoreAboutUs />
      <ClientsStrip />
      <Testimonial />
    </section>
  );
};
export default AboutUs;
