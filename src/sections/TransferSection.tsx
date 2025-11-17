import { motion } from "framer-motion";

const comparisonCards = [
  {
    title: "Unlimited phones, one smart eSIM",
    image: "/images/transfer-1.png",
  },
  {
    title: "One phone, one chance",
    image: "/images/transfer-2.png",
  },
] as const;

export default function TransferSection() {
  return (
    <section className="relative py-16 md:py-24 bg-[#feece0] dark:bg-[#050315] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-80 h-80 bg-gradient-to-br from-[#fcd34d] via-transparent to-transparent blur-3xl opacity-40 -left-10 top-0" />
        <div className="absolute w-72 h-72 bg-gradient-to-br from-[#c4b5fd] via-transparent to-transparent blur-3xl opacity-50 -right-12 bottom-0" />
      </div>

      <div className="container relative mx-auto px-4 max-w-screen-xl space-y-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[20px] md:text-4xl font-bold">
            Transfer your eSIM, Not your worries
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-5 md:gap-16 max-w-5xl mx-auto">
          {comparisonCards.map((card, index) => (
            <motion.article
              key={card.title}
              className="relative rounded-[36px] bg-white/30 backdrop-blur-xl border border-white/50 shadow-2xl shadow-[rgba(196,181,253,0.45)] overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />
              <div className="relative p-8 flex flex-col items-center gap-8">
                <div
                  className={`w-full rounded-[28px] bg-gradient-to-b  bg-opacity-80 p-4`}
                >
                  <div className="rounded-[24px]">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-contain scale-[1.85] md:scale-100"
                    />
                  </div>
                </div>
                <div className="space-y-3 text-center">
                  <h3 className="text-xs font-semibold">{card.title}</h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="text-justify md:text-center">
          Only Daryacell lets you move your eSIM to a new phone instantly and
          securely
        </p>
      </div>
    </section>
  );
}
