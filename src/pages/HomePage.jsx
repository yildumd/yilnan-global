import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiSun, FiBox, FiZap, FiCoffee, FiCode, FiMusic } from 'react-icons/fi';

const academySchools = [
  { icon: FiCoffee, label: 'Hospitality & Culinary' },
  { icon: FiCode, label: 'Technology' },
  { icon: FiMusic, label: 'Music' },
];
import Hero from '../components/sections/Hero';
import CTA from '../components/sections/CTA';
import Section from '../components/ui/Section';
import Container from '../components/ui/Container';
import { services } from '../data/services';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const sectors = ['Agriculture', 'Food & Flavour', 'Creative AI', 'Logistics', 'Commerce', 'Fintech'];

const ventures = [
  {
    icon: FiSun,
    category: 'AgriTech',
    image: '/ventures/agrisync.jpg',
    title: 'AI-powered agriculture, built in Jos.',
    description:
      'AI crop diagnosis, a produce marketplace, soil intelligence and farm GPS registration — all in one platform.',
    url: 'https://agrisyncai.farm',
    urlLabel: 'agrisyncai.farm',
    banner: 'linear-gradient(140deg,#14301d 0%,#0e2114 70%)',
    glow: 'rgba(242,165,22,0.26)',
  },
  {
    icon: FiBox,
    category: 'Food & Spice',
    image: '/ventures/mbegu.jpg',
    title: 'Export-grade Nigerian spice.',
    description:
      'Pepper Soup Spice, Mai Suya, and Naija Everyday — blended and packed from our own factory in Jos.',
    status: 'Factory complete · launching December 2026',
    banner: 'linear-gradient(140deg,#3a1a10 0%,#23120b 70%)',
    glow: 'rgba(214,92,38,0.3)',
  },
  {
    icon: FiZap,
    category: 'Creative AI',
    title: 'Your brand, animated in minutes.',
    description:
      'Rawa is our AI design & video studio — turning a logo and a line of text into studio-grade graphics and motion. Animate your story.',
    status: 'Live',
    banner: 'linear-gradient(140deg,#2a1708 0%,#3a1f0a 70%)',
    glow: 'rgba(255,90,31,0.32)',
    logo: '/rawa-logo-dark.png',
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />

      {/* Sector marquee — dark, bridges from hero */}
      <section className="border-y border-yilnan-line bg-yilnan-surface/40 overflow-hidden py-5">
        <div className="flex w-max animate-marquee">
          {[...sectors, ...sectors].map((s, i) => (
            <span key={i} className="flex items-center font-display text-xl text-yilnan-textMuted/80">
              <span className="px-8">{s}</span>
              <span className="text-yilnan-accent">•</span>
            </span>
          ))}
        </div>
      </section>

      {/* Positioning statement — LIGHT */}
      <Section className="bg-yilnan-light">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="font-display font-normal text-3xl md:text-5xl lg:text-[56px] tracking-tight leading-[1.05] text-yilnan-ink">
              Most studios build for others.{' '}
              <span className="text-yilnan-accentOnLight">We build for others — and for ourselves.</span>
            </p>
            <p className="mt-7 text-yilnan-inkMuted text-lg max-w-2xl mx-auto">
              Yilnan is a venture studio. We create and back companies across technology, food and
              creative AI — building for businesses in Nigeria and around the world.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Featured ventures — LIGHT, editorial rows */}
      <Section className="bg-yilnan-light !pt-0">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14"
          >
            <span className="text-sm font-semibold text-yilnan-accentOnLight">Our ventures</span>
            <h2 className="font-display font-normal text-3xl md:text-4xl lg:text-5xl tracking-tight mt-2 text-yilnan-ink">
              Businesses we own and run.
            </h2>
          </motion.div>

          <div className="space-y-16 md:space-y-24">
            {ventures.map((venture, idx) => (
              <div
                key={venture.title}
                className={`flex flex-col lg:items-center gap-8 lg:gap-16 ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}
              >
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex-1 w-full"
                >
                  <div
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-yilnan-lightBorder shadow-xl"
                    style={{ background: venture.banner }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{ background: `radial-gradient(80% 80% at 75% 15%, ${venture.glow}, transparent 60%)` }}
                    />
                    {venture.logo ? (
                      <img src={venture.logo} alt={venture.title} className="absolute inset-0 m-auto w-[72%] max-w-[300px] object-contain drop-shadow-2xl" />
                    ) : (
                      <venture.icon className="absolute inset-0 m-auto w-20 h-20 text-white/85" />
                    )}
                    {venture.image && (
                      <img
                        src={venture.image}
                        alt={venture.title}
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        className="absolute inset-0 z-10 h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 z-[15] h-20 bg-gradient-to-t from-black/45 to-transparent" />
                    <span className="absolute left-6 bottom-5 z-20 text-xs font-medium tracking-wide text-white/85">
                      {venture.category}
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex-1"
                >
                  <span className="text-sm font-semibold text-yilnan-accentOnLight">{venture.category}</span>
                  <h3 className="font-display text-2xl md:text-4xl tracking-tight text-yilnan-ink mt-2 mb-4">
                    {venture.title}
                  </h3>
                  <p className="text-yilnan-inkMuted leading-relaxed mb-5 max-w-lg">{venture.description}</p>
                  {venture.url ? (
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-yilnan-accentOnLight hover:brightness-110 transition-all"
                    >
                      Live at {venture.urlLabel}
                      <FiArrowUpRight />
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-2 text-sm text-yilnan-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      {venture.status}
                    </div>
                  )}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-16"
          >
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-yilnan-accentOnLight hover:brightness-110 font-medium transition-all"
            >
              See all our work
              <FiArrowRight />
            </Link>
          </motion.div>
        </Container>
      </Section>

      {/* What we build — services teaser — DARK (rhythm break) */}
      <Section>
        <Container>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-yilnan-accent">What we build</span>
            <h2 className="font-display font-normal text-3xl md:text-4xl lg:text-5xl tracking-tight text-yilnan-text mt-2">
              One studio, many capabilities.
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            {services.map((service) => (
              <div
                key={service.title}
                className="flex items-center gap-3 rounded-xl border border-yilnan-line bg-yilnan-surface/50 px-4 py-3.5 transition-colors hover:border-yilnan-accent/40"
              >
                <service.icon className="w-5 h-5 text-yilnan-accent flex-shrink-0" />
                <span className="text-sm text-yilnan-text leading-tight">{service.title}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-10"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-yilnan-accent hover:brightness-110 font-medium transition-all"
            >
              Explore services
              <FiArrowRight />
            </Link>
          </motion.div>
        </Container>
      </Section>

      {/* Yilnan Academy — LIGHT, opening 2027 */}
      <Section className="bg-yilnan-light">
        <Container>
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="flex-1 w-full"
            >
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-yilnan-lightBorder shadow-xl"
                style={{ background: 'linear-gradient(140deg,#102a52 0%,#0a1226 70%)' }}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: 'radial-gradient(80% 80% at 70% 20%, rgba(60,110,255,0.3), transparent 60%)' }}
                />
                <img
                  src="/yilnan-academy-logo.png"
                  alt="Yilnan Academy"
                  className="absolute inset-0 m-auto w-[78%] max-w-[360px] object-contain drop-shadow-xl"
                />
                <span className="absolute left-6 bottom-5 text-xs font-medium tracking-wide text-white/70">
                  Education · Opening 2027
                </span>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="flex-1"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-yilnan-accentOnLight bg-yilnan-accent/10 px-3 py-1 rounded-full mb-4">
                Opening 2027
              </span>
              <h2 className="font-display font-normal text-3xl md:text-4xl lg:text-5xl tracking-tight text-yilnan-ink mb-4">
                Yilnan Academy
              </h2>
              <p className="text-yilnan-inkMuted leading-relaxed mb-6 max-w-xl">
                A world-class training academy in Jos, building the next generation of African
                talent across three schools. Students learn by doing — taught by people who build
                and run real businesses.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3 mb-7">
                {academySchools.map((s) => (
                  <div key={s.label} className="flex items-center gap-2 text-sm text-yilnan-ink">
                    <span className="w-8 h-8 rounded-lg bg-yilnan-accent/10 border border-yilnan-accent/20 flex items-center justify-center">
                      <s.icon className="w-4 h-4 text-yilnan-accentOnLight" />
                    </span>
                    {s.label}
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/2348164083309?text=Hi%20Yilnan%2C%20I'd%20like%20to%20register%20my%20interest%20in%20Yilnan%20Academy%20(opening%202027)."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-yilnan-accent px-6 py-3 text-sm font-semibold text-yilnan-base transition hover:bg-yilnan-accentHi"
              >
                Register your interest
                <FiArrowRight />
              </a>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Final CTA — DARK */}
      <CTA />
    </>
  );
};

export default HomePage;
