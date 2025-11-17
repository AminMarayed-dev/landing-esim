import Globe from "@/components/ui/Globe";

export default function HeroGlobe() {
  return (
    <div className="relative w-full max-w-[440px] h-[320px] md:h-[420px]">
      <div className="relative z-10 flex items-center justify-center h-full">
        <Globe
          className="aspect-square w-full max-w-[18rem]"
          baseColor="#a855f7"
          markerColor="#f97316"
          glowColor="#c4b5fd"
          theta={0.2}
          scale={1.3}
          diffuse={1.6}
          mapBrightness={9}
        />
      </div>
    </div>
  );
}
