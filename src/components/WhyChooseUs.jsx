import { motion } from 'framer-motion';
import {
  FaTags, FaMedal, FaTruck, FaHeadset,
  FaWarehouse, FaPuzzlePiece,
} from 'react-icons/fa';

const benefits = [
  {
    icon: FaTags,
    title: 'Wholesale Pricing',
    desc: 'Unbeatable bulk rates with volume discounts. The more you order, the more you save — transparent pricing with zero hidden costs.',
    highlight: 'Best Rates Guaranteed',
    color: '#60B8FF',
    from: 'left',
  },
  {
    icon: FaMedal,
    title: 'Premium Quality',
    desc: '100% authentic, certified products from ISO-verified manufacturers. Every component passes rigorous quality checks before dispatch.',
    highlight: 'ISO Certified Products',
    color: '#FF9800',
    from: 'bottom',
  },
  {
    icon: FaTruck,
    title: 'Fast Delivery',
    desc: 'Nationwide shipping with dedicated logistics partners. Real-time tracking and guaranteed delivery timelines for all bulk orders.',
    highlight: 'Nationwide Coverage',
    color: '#66BB6A',
    from: 'right',
  },
  {
    icon: FaHeadset,
    title: 'Expert Support',
    desc: 'Our experienced technical team provides product selection guidance, specifications, and after-sales support — every step of the way.',
    highlight: '24/7 Available',
    color: '#AB47BC',
    from: 'left',
  },
  {
    icon: FaWarehouse,
    title: 'Wide Inventory',
    desc: 'All major global brands in stock. With 500+ products across 12 categories, we are your single source for all electrical procurement.',
    highlight: '500+ Products In Stock',
    color: '#26C6DA',
    from: 'bottom',
  },
  {
    icon: FaPuzzlePiece,
    title: 'Custom Solutions',
    desc: 'Tailored procurement packages designed for your specific business needs. From one-time orders to long-term supply agreements.',
    highlight: 'Tailored For You',
    color: '#EC407A',
    from: 'right',
  },
];

const getInitial = (from) => ({
  left:   { opacity: 0, x: -70 },
  right:  { opacity: 0, x: 70 },
  bottom: { opacity: 0, y: 60 },
}[from]);

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0D1117 0%, #0a1628 50%, #0D1117 100%)' }}
    >
      {/* Radial glows */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `
          radial-gradient(circle at 15% 50%, rgba(30,144,255,0.06) 0%, transparent 55%),
          radial-gradient(circle at 85% 50%, rgba(255,152,0,0.05) 0%, transparent 55%)
        `,
      }} />

      {/* Spinning decorative rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute pointer-events-none opacity-5"
        style={{
          width: 700, height: 700,
          borderRadius: '50%',
          border: '1px solid #1E90FF',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="section-container relative">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-20" style={{ textAlign: 'center' }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-4 block"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Our Advantage
          </motion.span>
          <h2 className="section-title text-white mb-4">
            Why Choose <span className="gradient-text">AJ FLUXO?</span>
          </h2>
          <div className="divider" style={{ marginLeft: 'auto', marginRight: 'auto' }} />
          <p className="section-subtitle mx-auto text-center">
            We don't just supply electrical parts — we build lasting partnerships that power
            your business forward with confidence.
          </p>
        </motion.div>

        {/* ── Benefits Grid ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {benefits.map(({ icon: Icon, title, desc, highlight, color, from }, i) => (
            <motion.div
              key={title}
              initial={getInitial(from)}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ x: 8, scale: 1.02 }}
              className="benefit-card group"
            >
              <motion.div
                className="benefit-icon"
                whileHover={{ rotate: [-5, 5, -5, 0], scale: 1.15 }}
                transition={{ duration: 0.5 }}
                style={{ color }}
              >
                <Icon />
              </motion.div>

              <div className="flex-1">
                <h3 className="card-title text-white mb-3">{title}</h3>
                <span
                  className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4"
                  style={{
                    color,
                    background: `${color}18`,
                    border: `1px solid ${color}35`,
                    fontFamily: "'Outfit', sans-serif",
                    letterSpacing: '0.03em',
                  }}
                >
                  {highlight}
                </span>
                <p className="card-body">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 rounded-2xl p-10 md:p-16 text-center relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,102,255,0.14) 0%, rgba(30,144,255,0.07) 50%, rgba(255,152,0,0.07) 100%)',
            border: '1px solid rgba(30,144,255,0.28)',
          }}
        >
          {/* Animated background glow */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.12, 0.05] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{ background: 'radial-gradient(circle at center, rgba(30,144,255,0.15) 0%, transparent 65%)' }}
          />

          <div className="relative">
            <h3
              className="text-white font-bold mb-5"
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em' }}
            >
              Ready to Power Your Business?
            </h3>
            <p className="text-gray-300 mb-10 max-w-xl mx-auto text-lg leading-relaxed" style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
              Join hundreds of satisfied businesses that trust AJ FLUXO for their
              electrical procurement needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-5" style={{ justifyContent: 'center', alignItems: 'center' }}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                <button className="btn-primary px-10 py-4">
                  <span>Contact Us Today</span>
                </button>
              </motion.a>
              <motion.a
                href="tel:+92-334-4903146"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                <button className="btn-outline px-10 py-4">
                  Call: +92-334-4903146
                </button>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
