import { motion } from "framer-motion";

const EASE_IN_OUT: [number, number, number, number] = [0.42, 0, 0.58, 1];
const EASE_OUT: [number, number, number, number] = [0, 0.55, 0.45, 1];
const LINEAR: [number, number, number, number] = [0, 0, 1, 1];

const orbTransition = {
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: EASE_IN_OUT,
};

export default function SplashLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#feece0] dark:bg-[#050315]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      {/* soft page background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-10 top-6 h-60 w-60 rounded-full bg-gradient-to-br from-[#c4b5fd] via-transparent to-transparent blur-3xl opacity-70" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tr from-[#f9a8d4] via-transparent to-transparent blur-3xl opacity-60" />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center gap-6"
        initial={{ y: 12, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: -8, scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        {/* glowing orb with logo and orbits */}
        <div className="relative h-64 w-64">
          {/* glass disc */}
          <motion.div
            className="absolute inset-[12%] rounded-full bg-white/35 shadow-[0_26px_60px_rgba(148,118,255,0.55)] backdrop-blur-3xl"
            animate={{ scale: [0.96, 1, 0.98, 1] }}
            transition={{ ...orbTransition, duration: 2.6 }}
          />

          {/* subtle inner glow */}
          <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.9),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(168,85,247,0.5),transparent_70%)]" />

          {/* rotating halo ring */}
          <motion.div
            className="absolute inset-[6%] rounded-full border border-white/40"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: LINEAR }}
          />

          {/* orbit paths */}
          <div className="absolute inset-[6%] rounded-full border border-white/20/0" />
          <motion.div
            className="absolute inset-[6%] rounded-full border border-white/20"
            style={{ clipPath: "inset(48% 0 0 0)" }}
            animate={{ rotate: [0, 6, -4, 0] }}
            transition={{ ...orbTransition, duration: 4.2 }}
          />
          <motion.div
            className="absolute inset-[14%] rounded-full border border-[#a855f7]/20"
            style={{ clipPath: "inset(0 8% 56% 8%)" }}
            animate={{ rotate: [-10, 6, -4, -10] }}
            transition={{ ...orbTransition, duration: 5.2 }}
          />

          {/* orbiting nodes */}
          {[14, 10, 6].map((top, index) => (
            <motion.div
              key={index}
              className="absolute inset-[10%]"
              animate={{ rotate: 360 }}
              transition={{
                duration: 10 + index * 4,
                repeat: Infinity,
                ease: LINEAR,
              }}
            >
              <div
                className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#8b5cf6] shadow-[0_0_18px_rgba(139,92,246,0.8)]"
                style={{ top: `${top}%` }}
              />
            </motion.div>
          ))}

          {/* logo tile at center */}
          <motion.div
            className="absolute inset-[26%] flex items-center justify-center rounded-[28px] bg-white/95 shadow-[0_18px_45px_rgba(88,28,135,0.55)]"
            animate={{ scale: [0.98, 1, 0.99, 1] }}
            transition={{ ...orbTransition, duration: 2.1 }}
          >
            <motion.img
              src="/images/header-desktop.png"
              alt="Daryacell logo"
              className="h-24 w-24 rounded-[24px] object-contain"
              initial={{ rotate: -6 }}
              animate={{ rotate: [ -6, 0, 3, -2, -6 ] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* floating badge */}
          <motion.div
            className="absolute -top-2 right-8 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold text-[#642d91] shadow-lg shadow-[#9877d8]/40 backdrop-blur"
            animate={{ y: [0, -4, 0], opacity: [0.9, 1, 0.9] }}
            transition={{ ...orbTransition, duration: 3.2 }}
          >
            Smart eSIM
          </motion.div>
        </div>

        {/* loading text + dots */}
        <div className="flex flex-col items-center gap-3">
          <motion.p
            className="text-xs font-semibold tracking-[0.32em] uppercase text-[#8b5cf6]"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
          >
            Loading
          </motion.p>

          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="h-1.5 w-1.5 rounded-full bg-[#8b5cf6]"
                animate={{
                  y: [0, -6, 0],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 0.85,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: EASE_IN_OUT,
                  delay: dot * 0.16,
                }}
              />
            ))}
          </div>

          <motion.p
            className="text-xs text-[#4c3b6b]/90"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.45 }}
          >
            Connecting you to a smarter network…
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
