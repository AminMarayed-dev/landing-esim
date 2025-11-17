import { useMemo, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Menu, Globe, Sun, Moon } from "lucide-react";
import { useTheme } from "@/theme/ThemeProvider";

interface RouteProps {
  href: string;
  label: string;
}

const routeList: RouteProps[] = [
  {
    href: "#how-to-setup",
    label: "How to setup",
  },
  {
    href: "#plans",
    label: "Plans",
  },
  {
    href: "#why-us",
    label: "Why Us",
  },
  {
    href: "#faq",
    label: "FAQ",
  },
  {
    href: "#contact",
    label: "Contact",
  },
];

function Header() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeRoute, setActiveRoute] = useState(routeList[0].href);
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === "dark";

  const handleScrollTo = (href: string) => {
    const id = href.replace(/^#/, "");
    const el = document.getElementById(id);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const headerOffset = 96;
    const targetY = window.scrollY + rect.top - headerOffset;

    window.scrollTo({
      top: targetY < 0 ? 0 : targetY,
      behavior: "smooth",
    });
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setActiveRoute(href);
    handleScrollTo(href);
  };

  const motionVariants = useMemo(
    () => ({
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
    }),
    []
  );

  return (
    <header className="sticky top-5 z-40 w-full">
      <div className="mx-auto hidden md:flex relative h-16 w-[90%] items-center rounded-full bg-[#e6dcd0] dark:bg-white/5 dark:border dark:border-white/10 px-4 shadow-lg dark:shadow-[0_18px_45px_rgba(15,23,42,0.9)]">
        <div className="flex items-center gap-3">
          <img
            src="/images/header-desktop.png"
            alt="dariya cell logo"
            className="h-10 w-10 rounded-full object-contain bg-white/80"
          />
        </div>
        <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-6 text-sm text-[#2d1f3a] dark:text-slate-100">
          {routeList.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(event) => handleNavClick(event, href)}
              className={`hover:text-[#8b5cf6] transition-colors ${
                activeRoute === href ? "text-[#8b5cf6]" : ""
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-3 text-[#2d1f3a] dark:text-slate-100 rounded-full bg-white/60 dark:bg-white/5 px-3 py-1.5 text-xs font-medium shadow-sm dark:shadow-none"
          >
            <Globe className="h-4 w-4" />
            {darkMode ? (
              <span className="flex items-center gap-1">
                <Moon className="h-4 w-4" /> Dark
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Sun className="h-4 w-4" /> Light
              </span>
            )}
          </button>
          <a
            rel="noreferrer noopener"
            href="https://github.com/leoMirandaa/shadcn-landing-page.git"
            target="_blank"
            className="inline-flex bg-[#8b5cf6] text-white text-sm font-semibold px-4 py-2 rounded-full"
          >
            purchase
          </a>
        </div>
      </div>

      <div className="mx-auto flex md:hidden relative h-14 w-[90%] items-center rounded-full bg-[#e6dcd0] dark:bg-white/5 dark:border dark:border-white/10 px-4 shadow-lg dark:shadow-[0_16px_36px_rgba(15,23,42,0.9)]">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger className="px-2">
            <Menu
              className="h-8 w-8 text-[#8b5cf6] cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              <span className="sr-only">Menu Icon</span>
            </Menu>
          </SheetTrigger>

          <SheetContent
            side={"left"}
            className="bg-transparent border-none p-0"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col h-full bg-black/70 text-white backdrop-blur-lg px-6 py-8 gap-6"
            >
              <div className="flex items-center justify-end">
                <SheetClose className="text-white text-2xl">×</SheetClose>
              </div>
              <nav className="flex flex-col gap-3">
                {routeList.map(({ href, label }: RouteProps) => {
                  const isActive = href === activeRoute;
                  return (
                    <motion.a
                      key={label}
                      href={href}
                      onClick={(event) => {
                        event.preventDefault();
                        setActiveRoute(href);
                        setIsOpen(false);
                        handleScrollTo(href);
                      }}
                      variants={motionVariants}
                      initial="initial"
                      animate="animate"
                      whileHover={{ scale: 1.03 }}
                      className={`rounded-full border border-white/40 px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#a855f7] text-white shadow-lg shadow-[#a855f7]/30"
                          : "bg-white/10 hover:bg-white/20"
                      }`}
                    >
                      {label}
                    </motion.a>
                  );
                })}
              </nav>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex flex-1 items-center justify-between rounded-full border border-white/40 px-4 py-3 text-sm">
                    <Globe className="h-4 w-4" />
                    <select className="bg-transparent text-white focus:outline-none">
                      <option className="bg-black text-white">EN</option>
                      <option className="bg-black text-white">FR</option>
                      <option className="bg-black text-white">AR</option>
                    </select>
                  </div>
                  <div className="flex flex-1 items-center justify-between rounded-full border border-white/40 px-4 py-3 text-sm">
                    <span className="flex items-center gap-2 text-xs">
                      {darkMode ? (
                        <Moon className="h-4 w-4" />
                      ) : (
                        <Sun className="h-4 w-4" />
                      )}
                      {darkMode ? "Dark" : "Light"}
                    </span>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className={`relative w-12 h-6 rounded-full overflow-hidden transition ${
                        darkMode ? "bg-[#a855f7]" : "bg-white/30"
                      }`}
                    >
                      <span
                        className={`absolute left-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white transition-transform ${
                          darkMode ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-auto" />
            </motion.div>
          </SheetContent>
        </Sheet>

        <img
          src="/logo/dariyacell-logo.svg"
          alt="dariya cell logo"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 object-contain"
        />

        <a
          rel="noreferrer noopener"
          href="https://github.com/leoMirandaa/shadcn-landing-page.git"
          target="_blank"
          className="ml-auto inline-flex bg-[#8b5cf6] text-white text-xs font-semibold px-4 py-2 rounded-full"
        >
          purchase
        </a>
      </div>
    </header>
  );
}

export default Header;
