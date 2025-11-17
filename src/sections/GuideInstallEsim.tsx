import { motion } from "framer-motion";

const guideSteps = [
  {
    title: "Buy and install the eSIM from Daria Cell",
    description:
      "Open your phone's settings and head to the SIM manager to start the activation.",
    caption: "Buy and install the eSIM from Dariacell",
    image: "/images/esim-1.png",
  },
  {
    title: "Get the QR code and get ready",
    description:
      "Use your camera to scan the QR we send—no physical card required.",
    caption: "Get the QR code and get ready",
    image: "/images/esim-2.png",
  },
  {
    title: "Enter the code on your phone",
    description:
      "Follow the prompts on screen; your phone handles the rest automatically.",
    caption: "Enter the code on your phone",
    image: "/images/esim-3.png",
  },
  {
    title: "Activate it and stay connected",
    description:
      "Switch plans, roam, and manage profiles straight from your device at any time.",
    caption: "Activate it and stay connected",
    image: "/images/esim-4.png",
  },
] as const;

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: index * 0.15 },
  }),
};

export default function GuideInstallEsim() {
  return (
    <section
      id="how-to-setup"
      className="relative py-16 md:py-24 bg-[#feece0] dark:bg-[#050315] overflow-hidden"
    >
      <div className="container relative mx-auto px-4 max-w-screen-xl space-y-12">
        <motion.div
          className="text-center space-y-4 max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="text-[26px] md:text-[44px] font-bold">
            Quick guide to installing eSIM
          </h2>
          <p className="text-[14px] md:text-[24px] text-gray-600 dark:text-gray-200 text-justify">
            With this simple, step-by -step guide, easily activate eSIM on your
            phone and stay connected without the need for a physical SIM card.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {guideSteps.map((step, index) => (
            <motion.article
              key={step.title}
              className="group relative rounded-[32px]  backdrop-blur shadow-xl shadow-[#e6c8ff]/40 border border-white/30 flex flex-col"
              variants={cardVariants}
              custom={index}
            >
              <div className="p-6 flex flex-col flex-1 gap-6">
                <div className="relative rounded-3xl bg-black/80 p-3 flex justify-center items-center">
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    className="w-full h-full object-contain rounded-2xl"
                  />
                  <div className="absolute inset-2 rounded-2xl ring-1 ring-white/20 pointer-events-none" />
                </div>
                <div className="space-y-3 text-center lg:text-left">
                  <p className="text-xs tracking-[0.5em] text-[var(--primary)] uppercase">
                    Step {index + 1}
                  </p>
                  <h3 className="text-xl font-semibold text-[#2d1f3a]">
                    {step.title}
                  </h3>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
