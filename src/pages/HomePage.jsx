import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiSun, FiBox, FiZap, FiBookOpen } from 'react-icons/fi';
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
    image: '/ventures/agrisync.jpg',
    category: 'AgriTech',
    title: 'AI-powered agriculture, built in Jos.',
    description:
      'AI crop diagnosis, a produce marketplace, soil intelligence and farm GPS registration — all in one platform.',
    url: 'https://agrisyncai.farm',
    urlLabel: 'agrisyncai.farm',
  },
  {
    icon: FiBox,
    image: '/ventures/mbegu.jpg',
    category: 'Food & Spice',
    title: 'Export-grade Nigerian spice.',
    description:
      'Pepper Soup Spice, Mai Suya, and Naija Everyday — blended and packed from our own factory in Jos.',
    status: 'Factory complete · launching December 2026',
  },
  {
    icon: FiZap,
    category: 'Creative AI',
    title: 'Your brand, animated in minutes.',
    description:
      'Rawa is our AI design & video studio — turning a logo and a line of text into studio-grade graphics and motion. Animate your story.',
    status: 'Live',
    brand: { bg: 'bg-gradient-to-br from-[#1a1206] to-[#2a1a08]', logo: '/rawa-icon.png' },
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
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-yilnan-lightBorder shadow-lg">
                    {venture.brand ? (
                      <div className={`flex h-full w-full items-center justify-center ${venture.brand.bg}`}>
                        <img src={venture.brand.logo} alt={venture.title} className="h-28 w-auto drop-shadow-lg" />
                      </div>
                    ) : (
                      <div className="relative h-full w-full bg-yilnan-lightCard">
                        <venture.icon className="absolute inset-0 m-auto w-16 h-16 md:w-20 md:h-20 text-yilnan-accent" />
                        <img
                          src={venture.image}
                          alt={venture.title}
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          className="relative z-10 h-full w-full object-cover"
                        />
                      </div>
                    )}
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
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-yilnan-lightBorder bg-yilnan-lightCard shadow-lg">
                <FiBookOpen className="absolute inset-0 m-auto w-16 h-16 md:w-20 md:h-20 text-yilnan-accent" />
                <img
                  src="/academy.jpg"
                  alt="Yilnan Academy"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="relative z-10 h-full w-full object-cover"
                />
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
                talent across two worlds — technology and hospitality. From software, AI and digital
                skills to professional culinary and hospitality training, students learn by doing,
                taught by people who build and run real businesses.
              </p>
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