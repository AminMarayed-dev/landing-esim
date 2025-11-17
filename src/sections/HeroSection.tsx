import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import HeroGlobe from "@/components/HeroGlobe";
import { gsap, useGSAP } from "@/lib/gsap";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const tl = gsap.timeline();
      tl.fromTo(
        ".hero-title-word",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
        }
      ).fromTo(
        ".hero-cta",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.25"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden min-h-[50vh] bg-[#feece0] dark:bg-[#050315]"
    >
      <div className="container mx-auto px-4 max-w-screen-xl relative flex flex-col lg:flex-row items-center gap-12 py-10">
        <motion.div
          className="w-full lg:w-1/2 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-[24px] md:text-[48px]  font-bold leading-tight text-[#2d1f3a] dark:text-slate-100">
            <span className="hero-title-word inline-block text-[#8b5cf6]">
              Smart
            </span>{" "}
            <span className="hero-title-word inline-block">Connection</span>{" "}
            <span className="hero-title-word inline-block text-[#8b5cf6]">
              Simple
            </span>{" "}
            <span className="hero-title-word inline-block">Life</span>
          </h1>
          <p className="text-[14px] md:text-[24px] text-[#5d5872] dark:text-slate-300 max-w-lg">
            We bring smart technology to your everyday moments making life
            simpler, smoother, and more connected.
          </p>
          <div className="hero-cta flex flex-col sm:flex-row items-start gap-4">
            <motion.button
              className="px-3 py-2 bg-[#602997] text-white rounded-full font-semibold text-lg shadow-lg transition-all text-[15px] md:px-4 md:text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                No limits <ChevronRight />
              </span>
            </motion.button>
          </div>
        </motion.div>
        <motion.div
          className="w-full lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <HeroGlobe />
        </motion.div>
      </div>
    </section>
  );
}
