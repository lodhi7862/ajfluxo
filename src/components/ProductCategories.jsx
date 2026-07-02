import { motion } from 'framer-motion';
import {
  FaTools, FaWifi, FaToggleOn, FaExchangeAlt,
  FaCog, FaServer, FaPlug, FaBroadcastTower,
  FaBatteryFull, FaLightbulb, FaTachometerAlt, FaShieldAlt,
} from 'react-icons/fa';
import { Link } from 'react-scroll';

const categories = [
  { icon: FaTools,          name: 'Bolts & Fasteners',            desc: 'M6, M8, M10 hex bolts, stainless steel, galvanized, and high-tensile fasteners for all industrial applications.',                   color: '#60B8FF' },
  { icon: FaWifi,           name: 'Electrical Cables',            desc: 'Power cables, control cables, armored cables, flexible wiring solutions for industrial and commercial use.',                         color: '#FF9800' },
  { icon: FaToggleOn,       name: 'Circuit Breakers & Switches',  desc: 'MCBs, MCCBs, isolators, and changeover switches — reliable protection for every electrical circuit.',                               color: '#1E90FF' },
  { icon: FaExchangeAlt,    name: 'Transformers',                 desc: 'Step-up, step-down, distribution, and isolation transformers from leading global manufacturers.',                                    color: '#AB47BC' },
  { icon: FaCog,            name: 'Motors & Motor Starters',      desc: 'AC motors, DC motors, variable frequency drives (VFD), soft starters, and DOL starters for all loads.',                            color: '#26C6DA' },
  { icon: FaServer,         name: 'Electrical Panels & DBs',      desc: 'Control panels, distribution boards, PLC panels, and MCC panels — custom-built or standard configurations.',                       color: '#66BB6A' },
  { icon: FaPlug,           name: 'Connectors & Terminals',       desc: 'Wire connectors, terminal blocks, industrial plugs, sockets, and junction accessories for clean wiring.',                           color: '#FF7043' },
  { icon: FaBroadcastTower, name: 'Relays & Contactors',          desc: 'Thermal overload relays, solid-state relays, power contactors, and auxiliary contacts for all ratings.',                           color: '#EC407A' },
  { icon: FaBatteryFull,    name: 'Power Factor Correction',      desc: 'Capacitor banks, harmonic filters, and automatic power factor correction (APFC) panels for energy savings.',                       color: '#FFCA28' },
  { icon: FaLightbulb,      name: 'Lighting Solutions',           desc: 'Industrial LED flood lights, high-bay fixtures, panel lights, and emergency lighting systems.',                                     color: '#42A5F5' },
  { icon: FaTachometerAlt,  name: 'Measurement & Testing',        desc: 'Digital multimeters, clamp meters, earth testers, insulation testers, and industrial power analyzers.',                            color: '#26A69A' },
  { icon: FaShieldAlt,      name: 'Safety Equipment',             desc: 'ELCBs, surge protectors, SPDs, safety disconnects — complete protection for personnel and equipment.',                             color: '#EF5350' },
];

/* Alternating entrance directions for variety */
const getVariant = (i) => {
  const from = i % 3 === 0 ? -60 : i % 3 === 1 ? 0 : 60;
  return {
    hidden: { opacity: 0, x: from, y: from === 0 ? 50 : 0, scale: 0.92 },
    show: {
      opacity: 1, x: 0, y: 0, scale: 1,
      transition: { duration: 0.65, delay: (i % 6) * 0.09, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };
};

export default function ProductCategories() {
  return (
    <section
      id="products"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0D1117 60%, #111827 100%)' }}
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
            className="text-amber-400 font-semibold text-sm tracking-widest uppercase mb-4 block"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Our Inventory
          </motion.span>
          <h2 className="section-title text-white mb-4">
            Product <span className="gradient-text">Categories</span>
          </h2>
          <div className="divider" style={{ marginLeft: 'auto', marginRight: 'auto' }} />
          <p className="section-subtitle mx-auto text-center">
            Comprehensive range of premium electrical components for every industry need —
            sourced from world-class manufacturers and verified for quality.
          </p>
        </motion.div>

        {/* ── Grid ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
        >
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            const variant = getVariant(i);
            return (
              <motion.div
                key={cat.name}
                variants={variant}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.25 },
                }}
                className="product-card group"
              >
                <motion.div
                  className="product-icon-wrap"
                  style={{ color: cat.color }}
                  whileHover={{ rotate: -8, scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                >
                  <Icon />
                </motion.div>

                <h3 className="card-title text-white mb-3 group-hover:text-blue-300 transition-colors duration-300">
                  {cat.name}
                </h3>
                <p className="card-body">{cat.desc}</p>

                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="mt-5 flex items-center gap-2 font-semibold text-sm"
                  style={{ color: cat.color, fontFamily: "'Outfit', sans-serif" }}
                >
                  View Details
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-20" style={{ textAlign: 'center' }}
        >
          <p className="text-gray-400 text-lg mb-8">
            Can't find what you're looking for?{' '}
            <span className="text-blue-400 font-semibold">We stock thousands of SKUs.</span>
          </p>
          <Link to="contact" smooth offset={-70} duration={600}>
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary px-10 py-4"
            >
              <span>Request a Custom Quote</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
