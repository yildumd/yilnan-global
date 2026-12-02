import { motion } from 'framer-motion';
import { FiCheckCircle, FiTarget, FiTrendingUp, FiUsers, FiBox, FiBriefcase, FiBookOpen } from 'react-icons/fi';
import Section from '../ui/Section';

const About = () => {
  const stats = [
    { icon: FiUsers, value: '3', label: 'Ventures Owned' },
    { icon: FiTrendingUp, value: '6+', label: 'Products Shipped' },
    { icon: FiTarget, value: '6+', label: 'Sectors' },
  ];

  const values = ['Africa-first', 'We own our work', 'Built to last', 'One idea at a time'];

  const groupStructure = [
    {
      icon: FiBox,
      title: 'Our Ventures',
      description: 'Products we own and run — AgriSync AI, Mbegu Flavours, Rawa by Yilnan.',
      status: 'Live',
    },
    {
      icon: FiBriefcase,
      title: 'Client Solutions',
      description: 'Software we build for businesses across Africa and beyond.',
      status: 'Active',
    },
    {
      icon: FiBookOpen,
      title: 'Yilnan Academy',
      description: 'Training the next generation — technology and hospitality.',
      status: 'Opening 2027',
    },
  ];

  return (
    <Section id="about" className="bg-yilnan-light">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left side – mission text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold text-yilnan-accentOnLight">
            Who we are
          </span>
          <h2 className="font-display font-normal text-3xl md:text-4xl lg:text-5xl tracking-tight mt-3 mb-6 text-yilnan-ink">
            A studio that builds — and{' '}
            <span className="text-yilnan-accentOnLight">owns</span> — what it believes in.
          </h2>
          <p className="text-yilnan-inkMuted leading-relaxed mb-6">
            Yilnan Global Concepts is a Jos-based venture studio building across technology, food and
            creative AI. We don't just build software for hire — we build and run our own ventures,
            from an AI agricultural platform to an export-grade spice brand and an AI design studio.
            That's the difference: we back our own ideas with the same craft we bring to yours.
          </p>
          <p className="text-yilnan-inkMuted leading-relaxed mb-6">
            It started with a simple belief — that world-class products can be built from Plateau
            State, for Nigeria and the wider world. Since then we've shipped platforms across
            agriculture, health, logistics, commerce and food. Some we own. Some we built for
            clients. All of them solve real problems.
          </p>
          <p className="text-yilnan-inkMuted leading-relaxed mb-8">
            When you work with Yilnan, you're not handing your idea to a shop that's never carried
            the risk itself. We know what it takes to launch, run and grow a real product — because
            we do it with our own.
          </p>

          {/* Quick values list */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {values.map((value, idx) => (
              <motion.div
                key={value}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-2"
              >
                <FiCheckCircle className="text-yilnan-accentOnLight w-5 h-5 flex-shrink-0" />
                <span className="text-sm text-yilnan-ink">{value}</span>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-yilnan-lightBorder">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-6 h-6 text-yilnan-accentOnLight mx-auto mb-2" />
                <div className="font-display text-3xl text-yilnan-ink">{stat.value}</div>
                <div className="text-xs text-yilnan-inkMuted">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right side – group structure visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl border border-yilnan-lightBorder bg-yilnan-lightCard p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-mono text-yilnan-inkMuted">yilnan_group_structure</span>
            </div>
            <div className="space-y-4">
              {groupStructure.map((item) => (
                <div key={item.title} className="bg-yilnan-light rounded-xl p-4 flex items-start gap-3 border border-yilnan-lightBorder">
                  <div className="w-9 h-9 rounded-lg bg-yilnan-accent/10 border border-yilnan-accent/30 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-yilnan-accentOnLight" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-medium text-yilnan-ink">{item.title}</span>
                      <span className="text-xs text-yilnan-accentOnLight flex-shrink-0">{item.status}</span>
                    </div>
                    <p className="text-xs text-yilnan-inkMuted leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center text-xs text-yilnan-inkMuted">
              Based in Jos, Plateau State
            </div>
          </div>

          {/* Decorative floating badge */}
          <motion.div
            className="absolute -bottom-3 -left-3 rounded-xl border border-yilnan-lightBorder bg-yilnan-lightCard px-3 py-1.5 z-20 hidden sm:block shadow-md"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="flex items-center gap-1 text-xs text-yilnan-ink">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span>African‑first approach</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
};

export default About;