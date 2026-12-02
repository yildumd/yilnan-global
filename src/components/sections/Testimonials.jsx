import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import Section from '../ui/Section';

const testimonials = [
  {
    name: 'Mr. Greg Tapgun',
    role: 'Founder, Urban Rides',
    content: 'Professional, responsive, and deeply knowledgeable. They didn’t just build software — they improved our entire business model.',
    rating: 5,
  },
    {
    name: 'Mrs. Gloria Maren',
    role: 'Founder, Ryaniva',
    content: 'Yilnan turned Ryaniva from an idea into a real, working app — now live on the Play Store, with iOS on the way. Professional, reliable, and they understood exactly what our delivery business needed.',
    rating: 5,
  },
  {
    name: 'Mr. Patrick',
    role: 'Bethstream Solutions',
    content: 'Yilnan built us a clean, professional website with WhatsApp ordering and a dashboard that made running the business so much easier. A smooth process from start to finish.',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <Section id="testimonials" className="bg-yilnan-light">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-sm font-semibold text-yilnan-accentOnLight">
          What clients say
        </span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display font-normal text-3xl md:text-4xl lg:text-5xl tracking-tight mt-3 mb-4 text-yilnan-ink"
        >
          Trusted by businesses{' '}
          <span className="text-yilnan-accentOnLight">across Africa</span>
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, idx) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="flex flex-col rounded-2xl border border-yilnan-lightBorder bg-yilnan-lightCard p-7 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex gap-1 mb-5">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FiStar key={i} className="w-4 h-4 fill-yilnan-accent text-yilnan-accent" />
              ))}
            </div>
            <p className="font-display italic font-normal text-yilnan-ink text-lg leading-snug mb-6 flex-1">
              “{testimonial.content}”
            </p>
            <div>
              <h4 className="font-display text-base text-yilnan-ink">{testimonial.name}</h4>
              <p className="text-sm text-yilnan-inkMuted">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;