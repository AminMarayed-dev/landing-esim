import HeroSection from "@/sections/HeroSection";
import SliderSection from "@/sections/SliderSection";
import GuideInstallEsim from "@/sections/GuideInstallEsim";
import TransferSection from "@/sections/TransferSection";
import PlansSection from "@/sections/PlansSection";
import ContactSection from "@/sections/ContactSection";
import FaqSection from "@/sections/FaqSection";

function HomeView() {
  return (
    <>
      <HeroSection />
      <div className="relative bg-[#feece0]">
        <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 flex items-stretch">
          <img
            src="/images/left-side.png"
            alt=""
            aria-hidden="true"
            className="h-full w-auto object-cover opacity-70"
            loading="lazy"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 flex items-stretch">
          <img
            src="/images/right-side.png"
            alt=""
            aria-hidden="true"
            className="h-full w-auto object-cover opacity-70"
            loading="lazy"
          />
        </div>

        <div className="relative">
          <SliderSection />
          <GuideInstallEsim />
          <TransferSection />
          <PlansSection />
          <ContactSection />
          <FaqSection />
        </div>
      </div>
    </>
  );
}

export default HomeView;
