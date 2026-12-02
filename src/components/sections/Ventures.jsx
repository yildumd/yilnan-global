import { motion } from 'framer-motion';
import { FiArrowUpRight, FiSun, FiBox, FiZap } from 'react-icons/fi';
import Section from '../ui/Section';

const ventures = [
  {
    name: 'AgriSync AI',
    category: 'AgriTech',
    image: '/ventures/agrisync.jpg',
    description:
      'AI-powered agricultural platform for African farmers — AI crop diagnosis, a produce marketplace, farm GPS registration, soil intelligence, and SOS safety, delivered as a PWA with an Android app.',
    status: 'Live',
    url: 'https://agrisyncai.farm',
    urlLabel: 'agrisyncai.farm',
    tags: ['React', 'Vite', 'Firebase', 'Capacitor', 'AI'],
    icon: FiSun,
  },
  {
    name: 'Mbegu Flavours',
    category: 'Food & Spice',
    image: '/ventures/mbegu.jpg',
    description:
      "Yilnan's export-grade spice brand, built from a completed factory in Jos — Pepper Soup Spice, Mai Suya (Classic & Hot), and Naija Everyday blends.",
    status: 'Factory complete · launching December 2026',
    tags: ['Export-grade', 'Spice Blends', 'Food Production'],
    icon: FiBox,
  },
  {
    name: 'Rawa by Yilnan',
    category: 'Creative AI',
    description:
      'AI design & video studio — turn a logo and a line of text into studio-grade graphics and motion in minutes. Animate your story.',
    status: 'Live',
    tags: ['Design', 'Video', 'Creative AI'],
    icon: FiZap,
    brand: {
      bg: 'bg-gradient-to-br from-[#FFF3EC] to-[#FFE3D4]',
      logo: '/rawa-icon.png',
    },
  },
];

const Ventures = () => {
  return (
    <Section id="ventures" className="bg-yilnan-light">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold text-yilnan-accentOnLight">
          Our ventures
        </span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display font-normal text-4xl md:text-5xl tracking-tight mt-3 mb-4 text-yilnan-ink"
        >
          Businesses we <span className="text-yilnan-accentOnLight">own and run</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-yilnan-inkMuted text-lg"
        >
          Yilnan builds products we believe in enough to own — across tech, food and creative AI.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ventures.map((venture, index) => (
          <motion.div
            key={venture.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: index * 0.08, duration: 0.6 }}
            whileHover={{ y: -5 }}
            className="rounded-2xl border border-yilnan-lightBorder bg-yilnan-lightCard overflow-hidden group shadow-lg hover:shadow-xl transition-shadow"
          >
            {/* banner */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-yilnan-lightBorder">
              {venture.brand ? (
                <div className={`flex h-full w-full items-center justify-center ${venture.brand.bg}`}>
                  <img src={venture.brand.logo} alt={venture.name} className="h-24 w-auto drop-shadow-sm" />
                </div>
              ) : (
                <div className="relative h-full w-full bg-yilnan-light">
                  <venture.icon className="absolute inset-0 m-auto w-14 h-14 text-yilnan-accent" />
                  <img
                    src={venture.image}
                    alt={venture.name}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="relative z-10 h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="p-6 md:p-7">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-medium text-yilnan-accentOnLight bg-yilnan-accent/10 px-2.5 py-1 rounded-full">
                    {venture.category}
                  </span>
                  <h3 className="font-display text-2xl mt-3 mb-2 text-yilnan-ink">{venture.name}</h3>
                </div>
                <div className="w-10 h-10 rounded-lg bg-yilnan-light border border-yilnan-lightBorder p-1.5 flex-shrink-0 flex items-center justify-center">
                  {venture.brand ? (
                    <img src={venture.brand.logo} alt="" className="w-full h-full object-contain rounded" />
                  ) : (
                    <venture.icon className="w-full h-full text-yilnan-inkMuted" />
                  )}
                </div>
              </div>

              <p className="text-yilnan-inkMuted text-sm leading-relaxed mb-4">
                {venture.description}
              </p>

              <div className="flex items-center gap-2 text-sm mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-yilnan-ink">{venture.status}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {venture.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full bg-yilnan-light text-yilnan-inkMuted border border-yilnan-lightBorder"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {venture.url && (
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-yilnan-accentOnLight hover:brightness-110 transition-all"
                >
                  Visit {venture.urlLabel}
                  <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Ventures;