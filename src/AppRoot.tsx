import { useEffect, useState } from "react";
import { RouterProvider } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { router } from "./routes/Routes";
import SplashLoader from "./components/SplashLoader";
import { ThemeProvider } from "./theme/ThemeProvider";

export default function AppRoot() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const delay = 1400;
    const timer = setTimeout(() => setShowLoader(false), delay);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <AnimatePresence>{showLoader && <SplashLoader />}</AnimatePresence>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
