import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, Mail, MessageCircle } from "lucide-react";

type FooterLink = {
  label: string;
  href: string;
};

type FooterSection = {
  title: string;
  links: FooterLink[];
  icons?: { icon: typeof Phone; href: string }[];
};

const sections: FooterSection[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Activate eSIM", href: "#" },
      { label: "Plans & Pricing", href: "#" },
      { label: "FAQs", href: "#" },
    ],
  },
  {
    title: "About Us",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Ownership", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Blog", href: "#" },
    ],
    icons: [
      { icon: Phone, href: "tel:+123456789" },
      { icon: Mail, href: "mailto:support@dariacell.com" },
      { icon: MessageCircle, href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Use", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Cookie Settings", href: "#" },
    ],
  },
];

function Footer() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <footer className="relative bg-[#feece0] dark:bg-[#050315] py-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-64 h-64 bg-gradient-to-br from-[#9fd1ff] via-transparent to-transparent blur-3xl opacity-50 -left-8 top-6" />
        <div className="absolute w-72 h-72 bg-gradient-to-br from-[#fbcfe8] via-transparent to-transparent blur-3xl opacity-40 -right-10 bottom-4" />
      </div>

      <div className="container relative mx-auto px-4 max-w-[1300px]">
        <div className="rounded-[40px] border border-white/40 dark:border-white/10 shadow-2xl shadow-[#dac0ff]/40 dark:shadow-[0_24px_70px_rgba(15,23,42,0.9)] bg-white/70 dark:bg-white/5 backdrop-blur-xl p-6 md:p-10 space-y-8">
          <div className="hidden md:flex gap-8">
            <div className="flex-1 max-w-sm space-y-3">
              <h3 className="text-xl font-semibold text-[#2d1f3a] dark:text-slate-100">
                Smart Connection, Simple Life
              </h3>
              <p className="text-xs text-[#5b4c6f] dark:text-slate-300">
                We make smart connectivity simple, secure, and for everyone.
              </p>
            </div>
            {sections.map((section) => (
              <div
                key={section.title}
                className="flex flex-col gap-3 min-w-[140px]"
              >
                <p className="text-sm font-semibold uppercase tracking-widest text-[#2d1f3a] dark:text-slate-100">
                  {section.title}
                </p>
                <div className="space-y-2 text-sm text-[#5b4c6f] dark:text-slate-300">
                  {section.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="block hover:text-[#2d1f3a] dark:hover:text-white transition"
                    >
                      {link.label}
                    </a>
                  ))}
                  {section.icons && (
                    <div className="flex gap-3 pt-2 text-[#2d1f3a] dark:text-slate-100">
                      {section.icons.map(({ icon: Icon, href }) => (
                        <a key={href} href={href}>
                          <Icon size={18} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="md:hidden rounded-[32px] overflow-hidden">
            {sections.map((section, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={section.title}
                  className="border-b border-black/20 dark:border-white/20 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-[#2d1f3a] dark:text-slate-100"
                  >
                    {section.title}
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-5 pb-4 text-sm text-[#5b4c6f] dark:text-slate-300 space-y-2"
                      >
                        {section.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            className="block"
                          >
                            {link.label}
                          </a>
                        ))}
                        {section.icons && (
                          <div className="flex gap-4 pt-2 text-[#2d1f3a] dark:text-slate-100">
                            {section.icons.map(({ icon: Icon, href }) => (
                              <a key={href} href={href}>
                                <Icon size={18} />
                              </a>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="border-white/40 dark:border-white/20 pt-6 flex flex-col items-center gap-4 text-[#2d1f3a] dark:text-slate-200 text-sm">
            <img
              src="/images/footer-logo.png"
              alt="dariya cell"
              className="h-full w-3/5"
            />
            <div className="flex flex-wrap justify-center gap-x-10 gap-y-2">
              <span>Centre de confiance</span>
              <span>Centre juridique</span>
              <span>Devenez notre partenaire</span>
              <span>Gérer les cookies</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
