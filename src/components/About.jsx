import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FaMedal, FaHandshake, FaTags, FaRocket,
  FaBolt, FaCheckCircle,
} from 'react-icons/fa';
import aboutImg from '../assets/about_image.png';

/* ─── Animated Counter ───────────────────────────────────── */
function useCountUp(target, inView, duration = 2200) {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    const end = parseInt(target.replace(/\D/g, ''));

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, target, duration]);

  return count;
}

function StatCounter({ number, suffix, label, inView, delay }) {
  const count = useCountUp(number, inView, 2000);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay }}
      className="stat-card glass-card"
    >
      <div className="stat-number">
        {count}{suffix}
      </div>
      <div className="text-gray-400 text-base mt-2 font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>
        {label}
      </div>
    </motion.div>
  );
}

const stats = [
  { number: '500', suffix: '+', label: 'Products In Stock' },
  { number: '12',  suffix: '+', label: 'Product Categories' },
  { number: '1000',suffix: '+', label: 'Happy Clients' },
  { number: '10',  suffix: '+', label: 'Years Experience' },
];

const values = [
  { icon: FaMedal,      title: 'Premium Quality',      desc: '100% authentic, certified electrical components from trusted global manufacturers.' },
  { icon: FaHandshake,  title: 'Reliability',           desc: 'Consistent supply, dependable service, and long-term partnerships with our clients.' },
  { icon: FaTags,       title: 'Competitive Pricing',   desc: 'Wholesale rates designed to give your business the best value on bulk orders.' },
  { icon: FaRocket,     title: 'Fast Delivery',         desc: 'Nationwide shipping with efficient logistics and real-time order tracking.' },
];

const tags = ['ISO Certified', 'Bulk Orders Welcome', 'Custom Packages', 'Expert Consultation'];

export default function About() {
  const [statsInView, setStatsInView] = useState(false);

  return (
    <section
      id="about"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0D1117 0%, #111827 100%)' }}
    >
      <div className="section-container">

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
            Who We Are
          </motion.span>
          <h2 className="section-title text-white mb-4">
            About <span className="gradient-text">AJ FLUXO</span>
          </h2>
          <div className="divider" style={{ marginLeft: 'auto', marginRight: 'auto' }} />
          <p className="section-subtitle mx-auto text-center">
            Your trusted wholesale partner for premium electrical components — built on integrity, excellence, and decades of industry expertise.
          </p>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">

          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="body-text text-gray-300 mb-7">
              At <span className="text-blue-400 font-semibold">AJ FLUXO</span>, we are committed to
              delivering high-quality electrical components and equipment to industries worldwide.
              Founded on the principles of integrity and excellence, we have grown to become one of
              the most trusted wholesale electrical suppliers in the region.
            </p>
            <p className="body-text text-gray-400 mb-7">
              We provide reliable, durable, and cost-effective wholesale solutions that keep your
              operations running seamlessly. Our vast inventory covers everything from basic
              fasteners and cables to sophisticated motor drives, control panels, and power factor
              correction systems.
            </p>
            <p className="body-text text-gray-400 mb-10">
              Whether you are an electrical contractor, an industrial plant manager, or a
              construction firm, AJ FLUXO is your one-stop destination for all electrical
              procurement needs. We partner with leading manufacturers to ensure every product
              meets the highest standards of quality and safety.
            </p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
            >
              {tags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={{
                    hidden: { opacity: 0, scale: 0.85 },
                    show:   { opacity: 1, scale: 1 },
                  }}
                  whileHover={{ scale: 1.06, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-blue-300 border border-blue-500/25 cursor-default"
                  style={{ background: 'rgba(30,144,255,0.08)', fontFamily: "'Outfit', sans-serif" }}
                >
                  <FaCheckCircle className="text-blue-400 text-xs" />
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-2xl overflow-hidden animate-glow-pulse"
            >
              <img
                src={aboutImg}
                alt="AJ FLUXO electrical warehouse – organized inventory"
                className="w-full object-cover"
                style={{ minHeight: '400px', maxHeight: '500px' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 180, damping: 14 }}
              className="absolute -bottom-6 -left-6 glass-card px-6 py-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center animate-glow-pulse">
                  <FaBolt className="text-blue-400 text-lg" />
                </div>
                <div>
                  <div className="text-white font-bold text-xl" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    10+ Years
                  </div>
                  <div className="text-gray-400 text-sm">of Industry Excellence</div>
                </div>
              </div>
            </motion.div>

            {/* Decorative ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-8 -right-8 pointer-events-none"
              style={{
                width: 120, height: 120,
                borderRadius: '50%',
                border: '2px dashed rgba(30,144,255,0.2)',
              }}
            />
          </motion.div>
        </div>

        {/* ── Stats ── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-24"
          onViewportEnter={() => setStatsInView(true)}
          viewport={{ once: true }}
        >
          {stats.map(({ number, suffix, label }, i) => (
            <StatCounter
              key={label}
              number={number}
              suffix={suffix}
              label={label}
              inView={statsInView}
              delay={i * 0.1}
            />
          ))}
        </motion.div>

        {/* ── Values ── */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ show: { transition: { staggerChildren: 0.13 } } }}
        >
          {values.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.95 },
                show:   { opacity: 1, y: 0,  scale: 1 },
              }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card p-8 text-center group"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-blue-500 transition-all duration-350"
              >
                <Icon className="text-blue-400 group-hover:text-white text-2xl transition-colors duration-300" />
              </motion.div>
              <h3 className="card-title text-white mb-3">{title}</h3>
              <p className="card-body">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
