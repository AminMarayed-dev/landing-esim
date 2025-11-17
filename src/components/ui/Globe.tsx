
import { useEffect, useMemo, useRef } from "react";
import createGlobe from "cobe";
import { cn } from "@/lib/utils";

type RGB = [number, number, number];

const hexToRgbNormalized = (hex: string): RGB => {
  let clean = hex.trim();
  if (clean.startsWith("#")) clean = clean.slice(1);
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((ch) => ch + ch)
      .join("");
  }
  if (clean.length !== 6) {
    console.warn(`Invalid hex color ${hex}, defaulting to black`);
    return [0, 0, 0];
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r / 255, g / 255, b / 255];
};

const resolveColor = (
  color: string | RGB | undefined,
  fallback: RGB
): RGB => {
  if (!color) return fallback;
  if (typeof color === "string") return hexToRgbNormalized(color);
  return color;
};

interface GlobeProps {
  className?: string;
  theta?: number;
  dark?: number;
  scale?: number;
  diffuse?: number;
  mapSamples?: number;
  mapBrightness?: number;
  baseColor?: string | RGB;
  markerColor?: string | RGB;
  glowColor?: string | RGB;
}

type MarkerLike = {
  location: [number, number];
  size: number;
};

const defaultMarkers: MarkerLike[] = [
  { location: [37.7749, -122.4194], size: 0.06 },
  { location: [48.8566, 2.3522], size: 0.07 },
  { location: [35.6762, 139.6503], size: 0.05 },
  { location: [-33.8688, 151.2093], size: 0.06 },
  { location: [25.2048, 55.2708], size: 0.05 },
];

export default function Globe({
  className,
  theta = 0.2,
  dark = 0,
  scale = 1.25,
  diffuse = 1.4,
  mapSamples = 60000,
  mapBrightness = 8,
  baseColor = "#cde3ff",
  markerColor = "#a855f7",
  glowColor = "#c084fc",
}: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeInstance = useRef<ReturnType<typeof createGlobe> | null>(null);
  const phi = useRef(0);
  const thetaRef = useRef(theta);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const resolvedBase = useMemo(
    () => resolveColor(baseColor, [0.2, 0.2, 0.2]),
    [baseColor]
  );
  const resolvedMarker = useMemo(
    () => resolveColor(markerColor, [1, 0, 0]),
    [markerColor]
  );
  const resolvedGlow = useMemo(
    () => resolveColor(glowColor, [0.5, 0.3, 0.9]),
    [glowColor]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const init = () => {
      if (!canvas) return;

      if (globeInstance.current) {
        globeInstance.current.destroy();
        globeInstance.current = null;
      }

      const bounds = canvas.getBoundingClientRect();
      const size = Math.min(bounds.width, bounds.height);
      const devicePixelRatio = window.devicePixelRatio || 1;
      canvas.width = size * devicePixelRatio;
      canvas.height = size * devicePixelRatio;

      globeInstance.current = createGlobe(canvas, {
        devicePixelRatio,
        width: canvas.width,
        height: canvas.height,
        phi: phi.current,
        theta: thetaRef.current,
        dark,
        scale,
        diffuse,
        mapSamples,
        mapBrightness,
        baseColor: resolvedBase,
        markerColor: resolvedMarker,
        glowColor: resolvedGlow,
        opacity: 1,
        offset: [0, 0],
        markers: defaultMarkers,
        onRender: (state) => {
          if (!dragging.current) {
            phi.current += 0.0025;
          }
          state.phi = phi.current;
          state.theta = thetaRef.current;
        },
      });
    };

    init();
    const handleResize = () => init();
    window.addEventListener("resize", handleResize);

    const handleDown = (event: MouseEvent) => {
      dragging.current = true;
      last.current = { x: event.clientX, y: event.clientY };
      canvas.style.cursor = "grabbing";
    };
    const handleMove = (event: MouseEvent) => {
      if (!dragging.current) return;
      const deltaX = event.clientX - last.current.x;
      const deltaY = event.clientY - last.current.y;
      const speed = 0.005;
      phi.current += deltaX * speed;
      thetaRef.current = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, thetaRef.current - deltaY * speed)
      );
      last.current = { x: event.clientX, y: event.clientY };
    };
    const handleUp = () => {
      dragging.current = false;
      canvas.style.cursor = "grab";
    };

    canvas.addEventListener("mousedown", handleDown);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
      globeInstance.current?.destroy();
      globeInstance.current = null;
    };
  }, [
    dark,
    scale,
    diffuse,
    mapSamples,
    mapBrightness,
    resolvedBase,
    resolvedGlow,
    resolvedMarker,
  ]);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center aspect-square w-full max-w-[20rem]",
        className
      )}
    >
      <CanvasOverlay />
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-grab"
        style={{ borderRadius: "50%" }}
      />
    </div>
  );
}

function CanvasOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/5 to-transparent" />
      <div className="absolute inset-4 rounded-full border border-white/10" />
      <div className="absolute inset-2 rounded-full blur-3xl opacity-40 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
    </div>
  );
}
