import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          className="fixed bottom-6 right-4 md:bottom-8 md:right-8 z-40"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.25 }}
        >
          <div className="rounded-full bg-gradient-to-tr from-[#8b5cf6] via-[#ec4899] to-[#38bdf8] p-[2px] shadow-lg shadow-[#8b5cf6]/40">
            <motion.span
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 dark:bg-[#050315] text-[#4c1d95] dark:text-white"
              whileHover={{ scale: 1.08, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp className="h-5 w-5" />
            </motion.span>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

