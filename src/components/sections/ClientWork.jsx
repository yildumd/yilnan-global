import { motion } from 'framer-motion';
import { FiArrowUpRight, FiServer, FiTruck, FiUsers, FiDroplet } from 'react-icons/fi';
import Section from '../ui/Section';

const clientWork = [
  {
    name: 'Bethstream Solutions',
    category: 'Networking & Security',
    image: '/work/bethstream.jpg',
    description:
      'Company site for a networking/security business, with WhatsApp ordering and an admin dashboard.',
    status: 'Live',
    url: 'https://bethstreamsolutions.com',
    urlLabel: 'bethstreamsolutions.com',
    tags: ['React', 'Vite', 'Firebase', 'Cloudinary'],
    icon: FiServer,
    banner: 'linear-gradient(140deg,#102033 0%,#0b1626 70%)',
    glow: 'rgba(80,160,255,0.26)',
  },
  {
    name: 'Ryaniva',
    category: 'Logistics',
    image: '/work/ryaniva.jpg',
    description: 'Logistics platform built for a growing delivery operation.',
    status: 'Live on Play Store · iOS pending',
    url: 'https://ryaniva.com.ng',
    urlLabel: 'ryaniva.com.ng',
    tags: ['Logistics', 'Mobile'],
    icon: FiTruck,
    banner: 'linear-gradient(140deg,#13261f 0%,#0c1711 70%)',
    glow: 'rgba(60,200,140,0.26)',
  },
  {
    name: 'Lee & Ray Agency',
    category: 'Recruitment / Talent',
    image: '/work/lee-ray.jpg',
    description:
      'Recruitment and talent outsourcing agency connecting businesses with vetted African talent — marketing site with WhatsApp enquiry and a talent-pool signup.',
    status: 'Live',
    url: 'https://lee-ray-agency.vercel.app/',
    urlLabel: 'lee-ray-agency.vercel.app',
    tags: ['Web', 'Marketing Site', 'WhatsApp'],
    icon: FiUsers,
    banner: 'linear-gradient(140deg,#2a1708 0%,#1b0f05 70%)',
    glow: 'rgba(242,165,22,0.28)',
  },
  {
    name: 'Marsherep Integrated Farm',
    category: 'Agriculture · Aquaculture',
    image: '/work/marsherep.jpg',
    description:
      'Website for a catfish farm in Pankshin — product showcase from fingerlings to smoked fish, with WhatsApp ordering.',
    status: 'Live',
    url: 'https://marsherepfarms.com',
    urlLabel: 'marsherepfarms.com',
    tags: ['Next.js', 'Web', 'WhatsApp'],
    icon: FiDroplet,
    banner: 'linear-gradient(140deg,#0e2a24 0%,#09191a 70%)',
    glow: 'rgba(45,200,170,0.26)',
  },
];

const ClientWork = () => {
  return (
    <Section id="client-work" className="bg-yilnan-light">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold text-yilnan-accentOnLight">Our work</span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display font-normal text-4xl md:text-5xl tracking-tight mt-3 mb-4 text-yilnan-ink"
        >
          Client <span className="text-yilnan-accentOnLight">solutions</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-yilnan-inkMuted text-lg"
        >
          Software we've built for founders and institutions across sectors.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clientWork.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: index * 0.06, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-yilnan-lightBorder bg-yilnan-lightCard overflow-hidden group shadow-sm hover:shadow-xl transition-shadow"
          >
            {/* Banner: designed gradient fallback + your real photo on top when present */}
            <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ background: project.banner }}>
              <div
                className="absolute inset-0"
                style={{ background: `radial-gradient(85% 85% at 78% 12%, ${project.glow}, transparent 60%)` }}
              />
              <project.icon className="absolute inset-0 m-auto w-12 h-12 text-white/80" />
              {project.image && (
                <img
                  src={project.image}
                  alt={project.name}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 z-[15] h-16 bg-gradient-to-t from-black/45 to-transparent" />
              <span className="absolute left-5 bottom-4 z-20 text-[11px] font-medium tracking-wide text-white/85">
                {project.category}
              </span>
            </div>

            <div className="p-6">
              <h3 className="font-display text-xl text-yilnan-ink mb-2">{project.name}</h3>
              <p className="text-yilnan-inkMuted text-sm leading-relaxed mb-4">{project.description}</p>

              <div className="flex items-center gap-2 text-sm mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-yilnan-ink">{project.status}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full bg-yilnan-light text-yilnan-inkMuted border border-yilnan-lightBorder"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-yilnan-accentOnLight hover:brightness-110 transition-all"
                >
                  Visit {project.urlLabel}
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

export default ClientWork;