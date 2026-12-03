import { motion } from 'framer-motion';
import { FiArrowUpRight, FiSun, FiBox, FiZap } from 'react-icons/fi';
import Section from '../ui/Section';

const ventures = [
  {
    name: 'AgriSync AI',
    category: 'Agriculture · AI',
    image: '/ventures/agrisync.jpg',
    description:
      "An agronomist in every farmer's pocket — AI crop diagnosis, soil intelligence and a marketplace, built for the realities of African farming.",
    status: 'Live',
    url: 'https://agrisyncai.farm',
    urlLabel: 'agrisyncai.farm',
    tags: ['React', 'Vite', 'Firebase', 'Capacitor', 'AI'],
    icon: FiSun,
    banner: 'linear-gradient(140deg,#14301d 0%,#0e2114 70%)',
    glow: 'rgba(242,165,22,0.26)',
  },
  {
    name: 'Mbegu Flavours',
    category: 'Food · Brand',
    image: '/ventures/mbegu.jpg',
    description:
      'A premium Nigerian spice brand bringing bold, authentic flavour to kitchens at home and abroad — rooted here, made for everywhere.',
    status: 'Factory complete · launching December 2026',
    tags: ['Export-grade', 'Spice Blends', 'Food Production'],
    icon: FiBox,
    banner: 'linear-gradient(140deg,#3a1a10 0%,#23120b 70%)',
    glow: 'rgba(214,92,38,0.3)',
  },
  {
    name: 'Rawa by Yilnan',
    category: 'Creative AI',
    description:
      'AI design & video studio — turn a logo and a line of text into studio-grade graphics and motion in minutes. Animate your story.',
    status: 'Live',
    tags: ['Design', 'Video', 'Creative AI'],
    icon: FiZap,
    banner: 'linear-gradient(140deg,#2a1708 0%,#3a1f0a 70%)',
    glow: 'rgba(255,90,31,0.32)',
    logo: '/rawa-logo-dark.png',
  },
];

const Ventures = () => {
  return (
    <Section id="ventures" className="bg-yilnan-light">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold text-yilnan-accentOnLight">Our ventures</span>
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
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-yilnan-lightBorder bg-yilnan-lightCard overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow"
          >
            {/* Banner: designed gradient fallback + your real photo on top when present */}
            <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ background: venture.banner }}>
              <div
                className="absolute inset-0"
                style={{ background: `radial-gradient(85% 85% at 78% 12%, ${venture.glow}, transparent 60%)` }}
              />
              {venture.logo ? (
                <img
                  src={venture.logo}
                  alt={venture.name}
                  className="absolute inset-0 m-auto w-[78%] max-w-[260px] object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <venture.icon className="absolute inset-0 m-auto w-14 h-14 text-white/80" />
              )}
              {venture.image && (
                <img
                  src={venture.image}
                  alt={venture.name}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 z-[15] h-16 bg-gradient-to-t from-black/45 to-transparent" />
              <span className="absolute left-5 bottom-4 z-20 text-[11px] font-medium tracking-wide text-white/85">
                {venture.category}
              </span>
            </div>

            <div className="p-6 md:p-7">
              <h3 className="font-display text-2xl text-yilnan-ink mb-2">{venture.name}</h3>
              <p className="text-yilnan-inkMuted text-sm leading-relaxed mb-4">{venture.description}</p>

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
