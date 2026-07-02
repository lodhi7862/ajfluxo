import { useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { FaArrowDown, FaBolt, FaShieldAlt, FaGlobe, FaStar } from 'react-icons/fa';
import heroBg from '../assets/hero_background.png';

const particles = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  size: Math.random() * 5 + 2,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: Math.random() * 8 + 5,
  delay: Math.random() * 5,
}));

const wordVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, delay: 0.4 + i * 0.14, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const taglineWords = ['Powering', 'Industries', 'with', 'Premium', 'Electrical', 'Solutions'];

const badges = [
  { icon: FaBolt,       label: '500+ Products' },
  { icon: FaShieldAlt, label: 'Certified Quality' },
  { icon: FaGlobe,     label: 'Nationwide Delivery' },
  { icon: FaStar,      label: '1000+ Happy Clients' },
];

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      {/* Background */}
      <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero-overlay" />

      {/* Scan line */}
      <div className="scan-line" />

      {/* Floating Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: p.id % 3 === 0
              ? 'rgba(255,152,0,0.9)'
              : p.id % 3 === 1
              ? 'rgba(30,144,255,0.9)'
              : 'rgba(255,255,255,0.6)',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Circuit SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.07 }}>
        <line x1="10%" y1="0" x2="10%" y2="100%" stroke="#1E90FF" strokeWidth="1" />
        <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#1E90FF" strokeWidth="1" />
        <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#1E90FF" strokeWidth="1" />
        <line x1="90%" y1="0" x2="90%" y2="100%" stroke="#1E90FF" strokeWidth="1" />
        <line x1="0" y1="25%" x2="100%" y2="25%" stroke="#FF9800" strokeWidth="1" />
        <line x1="0" y1="75%" x2="100%" y2="75%" stroke="#FF9800" strokeWidth="1" />
        <circle cx="10%" cy="25%" r="5" fill="#1E90FF" />
        <circle cx="30%" cy="75%" r="5" fill="#FF9800" />
        <circle cx="70%" cy="25%" r="5" fill="#FF9800" />
        <circle cx="90%" cy="75%" r="5" fill="#1E90FF" />
        <circle cx="50%" cy="50%" r="3" fill="#ffffff" opacity="0.5" />
      </svg>

      {/* ── Big spinning ring decoration ── */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute pointer-events-none"
        style={{
          width: 600, height: 600,
          borderRadius: '50%',
          border: '1px dashed rgba(30,144,255,0.1)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute pointer-events-none"
        style={{
          width: 400, height: 400,
          borderRadius: '50%',
          border: '1px dashed rgba(255,152,0,0.12)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Content */}
      <div className="hero-content">
        <motion.div variants={container} initial="hidden" animate="show">

          {/* Eyebrow badge */}
          <motion.div variants={fadeUp} className="flex justify-center mb-12">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-white/5 border border-blue-400/30 text-blue-300 backdrop-blur-sm"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <FaBolt className="text-amber-400" />
              Pakistan's Premier Wholesale Electrical Supplier
            </motion.span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            variants={fadeUp}
            className="text-white mb-10"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(3.5rem, 9vw, 7rem)',
              letterSpacing: '-0.04em',
              lineHeight: 1.06,
            }}
          >
            AJ{' '}
            <span className="gradient-text">FLUXO</span>
          </motion.h1>

          {/* Tagline — word by word */}
          <motion.div
            variants={container}
            className="flex flex-wrap justify-center gap-x-3 gap-y-3 mb-12"
            style={{ perspective: 800 }}
          >
            {taglineWords.map((word, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={wordVariants}
                className="font-medium"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 'clamp(1.15rem, 2.5vw, 1.6rem)',
                  color: i === 4 || i === 5 ? '#FF9800' : 'rgba(209,213,219,0.95)',
                  fontWeight: i === 4 || i === 5 ? 700 : 400,
                  display: 'inline-block',
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="products" smooth offset={-70} duration={700}>
              <motion.button
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary text-base px-10 py-4"
              >
                <span className="flex items-center gap-2.5">
                  <FaBolt className="text-amber-300" />
                  Explore Our Products
                </span>
              </motion.button>
            </Link>
            <Link to="contact" smooth offset={-70} duration={700}>
              <motion.button
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline text-base px-10 py-4"
              >
                Get a Free Quote
              </motion.button>
            </Link>
          </motion.div>

          {/* Badges */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3">
            {badges.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 + i * 0.1 }}
                whileHover={{ scale: 1.06, y: -2 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/12 backdrop-blur-sm cursor-default"
              >
                <Icon className="text-blue-400 text-sm" />
                <span className="text-gray-200 text-sm font-semibold" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          {/* <span className="text-gray-400 text-xs tracking-widest uppercase font-medium">Scroll</span> */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FaArrowDown className="text-blue-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
