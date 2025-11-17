import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar } from "swiper/modules";
import { gsap, useGSAP } from "@/lib/gsap";

import "swiper/css";
import "swiper/css/scrollbar";

const sliderCards = [
  {
    img: "/images/slider-1.png",
    title: "Keep your number, switch phones easily",
    des: "Whenever you change phones or want to switch between two phones, just activate the eSIM profile and continue—your number stays the same, no card swipes or visits required",
  },
  {
    img: "/images/slider-2.png",
    title: "Old phone? No problem!",
    des: "If your phone isn't very new or you think eSIM won't work, don't worry. Dariacell is designed to work even on older models—it's a technology for everyone, not just the latest phones",
  },
  {
    img: "/images/slider-3.png",
    title: "Pay easily, go with confidence",
    des: "With Dariacell eSIM, you can make your digital payments conveniently and securely, wherever you are. No need for hassle or worry, everything is provided to you simply and securely.",
  },
] as const;

type FeatureCardProps = (typeof sliderCards)[number];

function FeatureCard({ img, title, des }: FeatureCardProps) {
  return (
    <article className="feature-card slider-feature-card">
      <div className="feature-card__body">
        <div
          //   className={`feature-illustration feature-illustration--${accent}`}
          aria-hidden="true"
        >
          <img
            src={img}
            alt={title}
            className="feature-card__img"
            loading="lazy"
          />
        </div>
        <div className="feature-card__content">
          <h3 className="feature-card__title">{title}</h3>
          <p className="feature-card__description">{des}</p>
        </div>
      </div>
    </article>
  );
}

export default function SliderSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        ".slider-feature-card",
        { y: 40, opacity: 0, rotate: -2 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-[#feece0] dark:bg-[#050315] overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-7xl relative">
        <div className="text-center max-w-5xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Simpler, Faster, Smarter
          </h2>
          <p className="text-base md:text-[24px] text-gray-600 dark:text-gray-200 text-justify md:whitespace-nowrap">
            A new generation of communications without a physical SIM card,
            fast, secure and always available
          </p>
        </div>

        <div className="mt-14 lg:hidden pb-12 slider-mobile-swiper">
          <Swiper
            spaceBetween={24}
            slidesPerView={1}
            centeredSlides
            scrollbar={{ draggable: true }}
            modules={[Scrollbar]}
          >
            {sliderCards.map((card) => (
              <SwiperSlide key={card.title}>
                <FeatureCard {...card} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-14 hidden lg:grid gap-10 grid-cols-3">
          {sliderCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
