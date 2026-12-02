import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const stats = [
  { value: "3", label: "ventures owned" },
  { value: "5", label: "live client products" },
  { value: "6+", label: "sectors" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-yilnan-base">
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/hero.jpg"
          alt=""
          onError={(e) => { e.currentTarget.style.display = "none"; }}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-yilnan-base via-yilnan-base/92 to-yilnan-base/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-yilnan-base via-transparent to-yilnan-base/30" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px]"
        style={{
          background:
            "radial-gradient(circle at 70% 30%, rgba(242,165,22,0.16), transparent 62%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-6 pt-28 pb-12">
        <div className="max-w-3xl">
          <motion.h1
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="show"
            className="mb-7 font-display font-normal leading-[0.98] tracking-[-0.02em] text-yilnan-text text-[42px] sm:text-6xl md:text-7xl lg:text-[90px]"
          >
            We build world-class ventures
            <br />
            <span className="text-yilnan-textFaint">—</span> from Africa, for{" "}
            <span className="text-yilnan-accent">the world.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="mb-10 max-w-xl text-lg leading-relaxed text-yilnan-textMuted"
          >
            Yilnan Global Concepts designs, builds and grows digital ventures —
            and the brands behind them — to a global standard. Our own products,
            and the ones we build for ambitious people everywhere.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="flex flex-wrap items-center gap-3.5"
          >
            <Link
              to="/portfolio"
              className="rounded-full bg-yilnan-accent px-7 py-3.5 text-sm font-semibold text-yilnan-base transition hover:bg-yilnan-accentHi"
            >
              See our work
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-yilnan-line px-7 py-3.5 text-sm font-medium text-yilnan-text backdrop-blur-sm transition hover:border-yilnan-text"
            >
              Start a project
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate="show"
          className="mt-16 flex max-w-2xl border-t border-yilnan-line pt-7"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex-1 ${i < stats.length - 1 ? "border-r border-yilnan-line" : ""} px-5 first:pl-0`}
            >
              <div className="font-display text-4xl font-medium tracking-tight text-yilnan-text sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-1.5 text-sm text-yilnan-textFaint">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}