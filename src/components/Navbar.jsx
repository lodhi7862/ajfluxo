import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBolt, FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
  { label: 'About', to: 'about' },
  { label: 'Products', to: 'products' },
  { label: 'Why Us', to: 'why-us' },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar px-6 py-4 ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="section-container">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg">
                  <FaBolt className="text-white text-lg" />
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping-slow" />
              </div>
              <Link to="hero" smooth offset={0} duration={500} className="flex flex-col leading-none">
                <span className="font-outfit font-900 text-xl tracking-tight text-white" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900 }}>
                  AJ <span className="gradient-text">FLUXO</span>
                </span>
                <span className="text-[10px] text-gray-400 tracking-widest uppercase font-medium">Electrical Solutions</span>
              </Link>
            </motion.div>

            {/* Desktop Nav */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="hidden md:flex items-center gap-8"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  offset={-70}
                  duration={600}
                  className="nav-link"
                >
                  {link.label}
                </Link>
              ))}
              <Link to="contact" smooth offset={-70} duration={600}>
                <button className="btn-primary text-sm px-5 py-2.5">
                  <span>Get a Quote</span>
                </button>
              </Link>
            </motion.div>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2 z-[1001] relative"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {menuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaTimes className="text-white text-xl" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaBars className="text-white text-xl" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[998] md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="mobile-menu md:hidden"
            >
              <div className="flex items-center gap-2 mb-6 pb-6 border-b border-white/10">
                <FaBolt className="text-blue-400 text-lg" />
                <span className="font-outfit font-bold text-lg text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  AJ FLUXO
                </span>
              </div>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={link.to}
                    smooth
                    offset={-70}
                    duration={600}
                    className="mobile-nav-link block"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.07 }}
                className="mt-4"
              >
                <Link to="contact" smooth offset={-70} duration={600} onClick={() => setMenuOpen(false)}>
                  <button className="btn-primary w-full justify-center">
                    <span>Get a Quote</span>
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
