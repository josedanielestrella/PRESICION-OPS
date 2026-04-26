import Banner from "@/modules/public/components/HomePage/Banner";
import About from "@/modules/public/components/HomePage/About";
import FeaturesBenefits from "@/modules/public/components/HomePage/FeaturesBenefits";
import PricingPlans from "@/modules/public/components/HomePage/PricingPlans";
import Testimonial from "@/modules/public/components/HomePage/Testimonial";

export default function Home() {
  return (
    <div>
      <Banner />
      <About />
      <FeaturesBenefits />
      <PricingPlans />
      <Testimonial />
    </div>
  );
}
