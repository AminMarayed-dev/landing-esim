import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!barRef.current) return;

      gsap.set(barRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      gsap.to(barRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
        },
      });
    },
    { scope: barRef }
  );

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1.5">
      <div className="mx-auto h-full max-w-screen-xl rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
        <div
          ref={barRef}
          className="h-full w-full bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#38bdf8] shadow-[0_0_18px_rgba(129,140,248,0.7)]"
        />
      </div>
    </div>
  );
}

