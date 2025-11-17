import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type PlanCategory = "data" | "calls" | "texts";

const tabs: PlanCategory[] = ["data", "calls", "texts"];

const plans: Record<
  PlanCategory,
  {
    name: string;
    coverage: string;
    data: string;
    calls: string;
    texts: string;
    validity: string;
    price: string;
  }
> = {
  data: {
    name: "Discover+",
    coverage: "137 Countries",
    data: "20 GB",
    calls: "200 mins",
    texts: "200 SMS",
    validity: "365 days",
    price: "€78.50",
  },
  calls: {
    name: "Voice Plus",
    coverage: "120 Countries",
    data: "10 GB",
    calls: "500 mins",
    texts: "150 SMS",
    validity: "90 days",
    price: "€49.90",
  },
  texts: {
    name: "Messenger Pro",
    coverage: "100 Countries",
    data: "6 GB",
    calls: "80 mins",
    texts: "600 SMS",
    validity: "120 days",
    price: "€32.90",
  },
};

export default function PlansSection() {
  const [activeTab, setActiveTab] = useState<PlanCategory>("data");

  const displayOrder = useMemo(() => {
    const activeIndex = tabs.indexOf(activeTab);
    const left = tabs[(activeIndex + tabs.length - 1) % tabs.length];
    const right = tabs[(activeIndex + 1) % tabs.length];
    return [left, activeTab, right];
  }, [activeTab]);

  return (
    <section
      id="plans"
      className="relative py-16 md:py-24 bg-[#feece0] dark:bg-[#050315] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-96 h-96 bg-gradient-to-br from-[#d8b4fe] via-transparent to-transparent blur-3xl opacity-40 -left-12 top-6" />
        <div className="absolute w-72 h-72 bg-gradient-to-br from-[#fbbf24] via-transparent to-transparent blur-3xl opacity-40 -right-10 bottom-0" />
      </div>

      <div className="container relative mx-auto px-4 max-w-screen-xl space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-[26px] md:text-4xl font-bold">Plans</h2>
          <p className="text-[14px] text-gray-600 dark:text-gray-200">
            Choose the plan that fits your journey
          </p>
        </div>

        <div className="flex justify-center">
          <div className="relative flex items-center gap-2 rounded-full bg-[#bcb5fe33] backdrop-blur-md border border-white/60 shadow-lg shadow-[#b19fff]/40 w-full max-w-xl p-1.5">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex-1 rounded-full px-6 py-2 text-sm font-semibold transition-colors overflow-hidden ${
                    isActive ? "text-white" : "text-[#4a3b62]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="plans-tab-indicator"
                      className="absolute inset-0 rounded-full bg-[var(--primary)]"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10 capitalize">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div className="flex flex-nowrap items-stretch justify-center gap-4 overflow-x-auto pb-4 md:overflow-visible pt-4">
            {displayOrder.map((tabKey, idx) => {
              const plan = plans[tabKey];
              const isActive = tabKey === activeTab;
              const rotate = idx === 0 ? -4 : idx === 2 ? 4 : 0;
              return (
                <motion.article
                  key={`${tabKey}-${plan.name}`}
                  layout
                  animate={{
                    scale: isActive ? 1.05 : 0.92,
                    opacity: isActive ? 1 : 0.78,
                    rotate: isActive ? 0 : rotate,
                    y: isActive ? 0 : 10,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  className={`rounded-[36px] bg-[#9c7ddf]/90  text-white px-6 sm:px-8 py-10 shadow-2xl shadow-[#b393ff]/40 border border-white/20 flex flex-col gap-6 min-w-[250px] sm:min-w-[280px] lg:min-w-[320px] ${
                    isActive ? "z-20" : "z-10"
                  }`}
                >
                  <div className="space-y-3 text-center">
                    <h3 className="text-2xl font-semibold">{plan.name}</h3>
                    <div className="flex items-center justify-center gap-3">
                      <span className="text-xs  uppercase text-white/70">
                        Coverage
                      </span>
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/30 text-white backdrop-blur whitespace-nowrap">
                        {plan.coverage}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-3 text-sm font-medium text-white/90">
                    <li className="flex justify-between border-b border-white/20 pb-2">
                      <span>Data</span>
                      <span>{plan.data}</span>
                    </li>
                    <li className="flex justify-between border-b border-white/20 pb-2">
                      <span>Calls</span>
                      <span>{plan.calls}</span>
                    </li>
                    <li className="flex justify-between border-b border-white/20 pb-2">
                      <span>Texts</span>
                      <span>{plan.texts}</span>
                    </li>
                    <li className="flex justify-between border-b border-white/20 pb-2">
                      <span>Validity</span>
                      <span>{plan.validity}</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Price</span>
                      <span className="font-semibold text-white">
                        {plan.price}
                      </span>
                    </li>
                  </ul>
                  <button
                    type="button"
                    className={`mt-auto rounded-full bg-white/25 text-white font-semibold py-3 text-sm tracking-wide backdrop-blur transition ${
                      isActive ? "shadow-lg shadow-white/20" : "opacity-70"
                    }`}
                  >
                    Buy Now
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
