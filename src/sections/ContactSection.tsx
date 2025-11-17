import { motion } from "framer-motion";

const fields = [
  { name: "firstName", label: "First Name", placeholder: "Leopoldo", type: "text" },
  { name: "lastName", label: "Last Name", placeholder: "Miranda", type: "text" },
  { name: "email", label: "Email", placeholder: "leomirandadev@gmail.com", type: "email" },
  { name: "subject", label: "Subject", placeholder: "Web Development", type: "text" },
] as const;

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-16 md:py-24 bg-[#feece0] dark:bg-[#050315] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-80 h-80 bg-gradient-to-br from-[#c084fc] via-transparent to-transparent blur-3xl opacity-40 -left-10 top-4" />
        <div className="absolute w-72 h-72 bg-gradient-to-br from-[#38bdf8] via-transparent to-transparent blur-3xl opacity-30 -right-12 bottom-0" />
      </div>

      <div className="container relative mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 text-center mb-10"
        >
          <h2 className="text-[26px] md:text-4xl font-bold">
            Your Message Matters
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[28px] bg-[#D9DEE366] dark:bg-white/5 border border-white/50 dark:border-white/10 shadow-2xl shadow-[#c8b0ff]/40 dark:shadow-[0_24px_60px_rgba(15,23,42,0.9)] backdrop-blur-md p-6 md:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 gap-5">
            {fields.map((field) => (
              <label
                key={field.name}
                className="flex flex-col gap-2 text-left text-sm font-semibold text-[#2d1f3a] dark:text-slate-100"
              >
                {field.label}
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  className="rounded-full bg-[#C4BEC39E] dark:bg-white/10 text-[#4f3f69] dark:text-slate-100 placeholder:text-[#6c5a85] px-4 py-3 border border-white/60 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#b78bff]"
                />
              </label>
            ))}
          </div>

          <label className="flex flex-col gap-2 text-left text-sm font-semibold text-[#2d1f3a] dark:text-slate-100">
            Message
            <textarea
              name="message"
              rows={4}
              placeholder="Your message..."
              className="rounded-[26px] bg-[#C4BEC39E] dark:bg-white/10 text-[#4f3f69] dark:text-slate-100 placeholder:text-[#6c5a85] px-4 py-3 border border-white/60 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#b78bff] resize-none"
            />
          </label>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full rounded-full bg-[#602997] text-white font-semibold py-2 text-lg tracking-wide shadow-lg shadow-[#9c7ddf]/40"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
