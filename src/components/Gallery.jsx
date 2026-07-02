import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaSearchPlus, FaImage, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import aboutImg from '../assets/about_image.png';
import heroBg from '../assets/hero_background.png';

const galleryItems = [
  { id: 1, src: '/1.jpeg', alt: 'Copper Lugs & Terminals', label: 'Copper Lugs & Terminals', category: 'Terminals' },
  { id: 2, src: '/2.jpeg', alt: 'Cable Terminals & Connectors', label: 'Cable Terminals & Connectors', category: 'Connectors' },
  { id: 3, src: '/3.jpeg', alt: 'Insulated Wire Terminals', label: 'Insulated Wire Terminals', category: 'Terminals' },
  { id: 4, src: '/4.jpeg', alt: 'Crimping Terminals', label: 'Crimping Terminals', category: 'Hardware' },
  { id: 5, src: '/5.jpeg', alt: 'Electrical Connectors', label: 'Electrical Connectors', category: 'Connectors' }
];

const realItems = galleryItems;

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  const openLightbox = (item) => { if (item.src) setSelected(item); };

  const prev = () => {
    const idx = realItems.findIndex((r) => r.id === selected.id);
    setSelected(realItems[(idx - 1 + realItems.length) % realItems.length]);
  };
  const next = () => {
    const idx = realItems.findIndex((r) => r.id === selected.id);
    setSelected(realItems[(idx + 1) % realItems.length]);
  };

  return (
    <section
      id="gallery"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0D1117 100%)' }}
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
            Our Products
          </motion.span>
          <h2 className="section-title text-white mb-4">
            Product <span className="gradient-text">Gallery</span>
          </h2>
          <div className="divider" style={{ marginLeft: 'auto', marginRight: 'auto' }} />
          <p className="section-subtitle mx-auto text-center">
            A visual showcase of our comprehensive electrical product range.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm border border-blue-400/25 text-blue-300"
            style={{ background: 'rgba(30,144,255,0.07)', fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}
          >
            <FaImage className="text-blue-400" />
            Premium certified copper lugs, connectors, and crimp terminals.
          </motion.div>
        </motion.div>

        {/* ── Gallery Grid ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, scale: 0.88, y: 30 },
                show:   { opacity: 1, scale: 1,    y: 0,
                  transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
                },
              }}
              whileHover={{ scale: item.src ? 1.03 : 1.01, y: -6 }}
              className="gallery-card"
              onClick={() => openLightbox(item)}
              style={{ cursor: item.src ? 'pointer' : 'default' }}
            >
              {item.src ? (
                <>
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <div className="gallery-overlay">
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <p className="text-white font-bold text-base mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                          {item.label}
                        </p>
                        <p className="text-gray-400 text-sm">{item.category}</p>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className="w-10 h-10 rounded-xl bg-blue-500/35 border border-blue-400/40 flex items-center justify-center"
                      >
                        <FaSearchPlus className="text-white text-sm" />
                      </motion.div>
                    </div>
                  </div>
                </>
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-4 py-12"
                  style={{ background: item.placeholder.bg, minHeight: '240px' }}
                >
                  <span className="text-5xl">{item.placeholder.icon}</span>
                  <p
                    className="font-bold text-lg"
                    style={{ color: item.placeholder.color, fontFamily: "'Outfit', sans-serif" }}
                  >
                    {item.label}
                  </p>
                  <span
                    className="text-xs font-semibold px-4 py-1.5 rounded-full border"
                    style={{
                      color: item.placeholder.color,
                      borderColor: `${item.placeholder.color}44`,
                      background: `${item.placeholder.color}12`,
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    Photo coming soon
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-backdrop"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1,   opacity: 1, y: 0 }}
              exit={{ scale: 0.8,    opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 22, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="relative"
            >
              <img src={selected.src} alt={selected.alt} className="lightbox-img" />

              <div className="absolute bottom-0 left-0 right-0 p-6 rounded-b-xl bg-gradient-to-t from-black/90 to-transparent">
                <p className="text-white font-bold text-lg" style={{ fontFamily: "'Outfit', sans-serif" }}>{selected.label}</p>
                <p className="text-gray-400">{selected.category}</p>
              </div>

              {/* Nav arrows */}
              {realItems.length > 1 && (
                <>
                  <motion.button
                    whileHover={{ scale: 1.1, x: -3 }}
                    onClick={(e) => { e.stopPropagation(); prev(); }}
                    className="absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
                  >
                    <FaChevronLeft />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1, x: 3 }}
                    onClick={(e) => { e.stopPropagation(); next(); }}
                    className="absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
                  >
                    <FaChevronRight />
                  </motion.button>
                </>
              )}

              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={() => setSelected(null)}
                className="absolute -top-5 -right-5 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-red-500 transition-colors"
                aria-label="Close lightbox"
              >
                <FaTimes />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
