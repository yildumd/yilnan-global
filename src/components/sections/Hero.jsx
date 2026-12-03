import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const stats = [
  { value: "3", label: "ventures owned" },
  { value: "6+", label: "products shipped" },
  { value: "6", label: "sectors, one studio" },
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
      {/* Designed background — needs no image */}
      <div aria-hidden="true" className="absolute inset-0">
        <span className="yx-blob yx-b1" />
        <span className="yx-blob yx-b2" />
        <span className="yx-grid absolute inset-0" />
      </div>

      {/* Optional hero image: shows if you add /hero.jpg, otherwise hidden */}
      <img
        src="/hero.jpg"
        alt=""
        aria-hidden="true"
        onError={(e) => { e.currentTarget.style.display = "none"; }}
        className="absolute inset-0 h-full w-full object-cover opacity-[0.18] mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-yilnan-base via-yilnan-base/50 to-transparent" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-6 pt-28 pb-12">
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

      <style>{`
        .yx-grid {
          background-image:
            linear-gradient(rgba(244,238,228,0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(244,238,228,0.045) 1px, transparent 1px);
          background-size: 60px 60px;
          -webkit-mask-image: radial-gradient(circle at 55% 28%, #000 8%, transparent 68%);
          mask-image: radial-gradient(circle at 55% 28%, #000 8%, transparent 68%);
        }
        .yx-blob { position: absolute; border-radius: 9999px; filter: blur(80px); }
        .yx-b1 {
          width: 580px; height: 580px; right: -150px; top: -190px;
          background: radial-gradient(circle, rgba(242,165,22,0.45), transparent 60%);
          animation: yxFloat1 18s ease-in-out infinite;
        }
        .yx-b2 {
          width: 480px; height: 480px; left: -140px; bottom: -180px;
          background: radial-gradient(circle, rgba(242,165,22,0.16), transparent 60%);
          animation: yxFloat2 22s ease-in-out infinite;
        }
        @keyframes yxFloat1 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-40px,34px); } }
        @keyframes yxFloat2 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(34px,-30px); } }
        @media (prefers-reduced-motion: reduce) { .yx-b1, .yx-b2 { animation: none; } }
      `}</style>
    </section>
  );
}
