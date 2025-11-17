import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "What exactly  is  an  eSIM  and  how is  it different from a regular SIM card?",
    answer:
      "An eSIM is a digital SIM card that is activated inside your phone, eliminating the need for a SIM card. Everything is done online and quickly.",
  },
  {
    question: "How can I buy and activate a Dariacell eSIM?",
    answer:
      "You can choose and purchase your desired plan through the Dariacell website. After that, you will receive a QR code that, when scanned, will activate the eSIM on your phone.",
  },
  {
    question: "What should I do if I lose the QR code?",
    answer:
      "Just log in to your account on the Dariacell website and receive the code again or contact support.",
  },
] as const;

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  return (
    <section
      id="faq"
      className="relative py-16 md:py-24 bg-[#feece0] dark:bg-[#050315] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-64 h-64 bg-gradient-to-br from-[#c084fc] via-transparent to-transparent blur-3xl opacity-40 -left-8 top-6" />
        <div className="absolute w-72 h-72 bg-gradient-to-br from-[#9fd1ff] via-transparent to-transparent blur-3xl opacity-30 -right-10 bottom-4" />
      </div>

      <div className="container relative mx-auto px-4 max-w-4xl space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-[40px] md:text-4xl font-bold">FAQS</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.article
                key={item.question}
                className={`rounded-[30px] border border-white/40 dark:border-white/10 shadow-lg shadow-[#c8a3ff]/30 dark:shadow-[0_22px_55px_rgba(15,23,42,0.9)] backdrop-blur-md bg-white/70 dark:bg-white/5 transition-colors ${
                  isOpen
                    ? "bg-gradient-to-r from-[#be95ff]/80 to-[#f5d0fe]/90 dark:from-[#4c1d95]/80 dark:to-[#7c3aed]/80"
                    : ""
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 text-[#2d1f3a] dark:text-slate-100 font-semibold"
                >
                  <span>{item.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="p-2 rounded-full bg-white/40 dark:bg-white/10 text-[#4f3f69] dark:text-slate-100"
                  >
                    <ChevronDown size={20} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-5 text-sm text-[#402f55] dark:text-slate-100"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        <div className="text-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full px-8 py-3 bg-[#9c7ddf] text-white font-semibold shadow-lg shadow-[#c8a3ff]/40"
          >
            More Questions
          </motion.button>
        </div>
      </div>
    </section>
  );
}
