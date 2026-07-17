import { motion } from 'framer-motion';
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
} from 'react-icons/fa';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const primaryContacts = [
  {
    icon: FaPhone,
    label: 'Primary Phone',
    value: '+92-334-4903146',
    sub: 'Call us directly',
    href: 'tel:+923344903146',
    action: 'Call now',
    color: '#1E90FF',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+92-311-4100584',
    sub: 'Chat with us instantly',
    href: 'https://wa.me/923114100584',
    action: 'Open chat',
    color: '#25D366',
  },
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'awaisjavaied05@gmail.com',
    sub: 'We reply within 24 hours',
    href: 'mailto:awaisjavaied05@gmail.com',
    action: 'Send email',
    color: '#FF9800',
  },
];

const secondaryContacts = [
  {
    icon: FaMapMarkerAlt,
    label: 'Our Location',
    value: 'Shop No.23 Plaza No 12 College Road Rawalpindi',
    sub: 'Punjab, Pakistan',
    color: '#AB47BC',
  },
  {
    icon: FaClock,
    label: 'Business Hours',
    value: 'Mon – Fri: 9 AM – 6 PM',
    sub: 'Saturday: 10 AM – 3 PM',
    color: '#26C6DA',
  },
];

// ---------------------------------------------------------------------------
// Motion variants
// ---------------------------------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.55,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

// ---------------------------------------------------------------------------
// Contact card
// ---------------------------------------------------------------------------

function ContactCard({ icon: Icon, label, value, sub, href, action, color, index }) {
  const content = (
    <>
      {/* Soft corner glow, plain inline radial-gradient — no dependency on
          any blur utility class */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 18,
          background: `radial-gradient(circle at 100% 0%, ${color}26 0%, transparent 55%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: 56,
          height: 56,
          borderRadius: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `${color}1F`,
          border: `1px solid ${color}40`,
          marginBottom: '1.5rem',
        }}
      >
        <Icon style={{ color, fontSize: '1.4rem' }} />
      </div>

      <p
        style={{
          position: 'relative',
          fontFamily: "'Outfit', sans-serif",
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          color: '#6B7280',
          marginBottom: '0.6rem',
        }}
      >
        {label}
      </p>

      <p
        className="card-title"
        style={{ position: 'relative', color: '#fff', marginBottom: '0.5rem' }}
      >
        {value}
      </p>

      <p className="card-body" style={{ position: 'relative' }}>
        {sub}
      </p>

      {/* Spacer keeps action links pinned to the bottom so every card in a
          row lines up evenly, even when text lengths differ */}
      <div style={{ position: 'relative', flex: 1 }} />

      {action && (
        <span
          style={{
            position: 'relative',
            marginTop: '1.5rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            color,
          }}
        >
          {action} <span aria-hidden="true">→</span>
        </span>
      )}
    </>
  );

  const cardStyle = {
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    padding: '2.25rem',
    textDecoration: 'none',
  };

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      style={{ height: '100%' }}
    >
      {href ? (
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="glass-card"
          style={cardStyle}
        >
          {content}
        </a>
      ) : (
        <div className="glass-card" style={cardStyle}>
          {content}
        </div>
      )}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D1117 0%, #111827 100%)' }}
    >
      {/* Background accents */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 900,
          maxWidth: '150vw',
          height: 600,
          background: 'radial-gradient(ellipse at center, rgba(30,144,255,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 500,
          maxWidth: '80vw',
          height: 400,
          background: 'radial-gradient(ellipse at center, rgba(255,152,0,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Same shared container class every other section on the site uses,
          so this stays perfectly aligned with the nav, hero, and footer */}
      <div className="section-container relative">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem', textAlign: 'center' }}
        >
          <span
            className="font-outfit"
            style={{
              display: 'block',
              marginBottom: '1rem',
              fontSize: '0.9rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.3em',
              color: 'var(--electric-blue-light)',
            }}
          >
            Get In Touch
          </span>
          <h2 className="section-title" style={{ color: '#fff', marginBottom: '0' }}>
            Contact <span className="gradient-text">Us</span>
          </h2>
          <div className="divider" style={{ marginLeft: 'auto', marginRight: 'auto' }} />
          <p className="section-subtitle">
            Reach out through any channel that suits you best. Our team is ready to
            assist with all your electrical procurement needs.
          </p>
        </motion.div>

        {/* Primary contacts */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {primaryContacts.map((item, i) => (
            <ContactCard key={item.label} {...item} index={i} />
          ))}
        </div>

        {/* Secondary contacts — own row, generous top margin */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8" style={{ marginTop: '1.75rem' }}>
          {secondaryContacts.map((item, i) => (
            <ContactCard key={item.label} {...item} index={i + 3} />
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            marginTop: '3.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
          }}
        >
          <a href="tel:+923344903146" className="btn-primary">
            <FaPhone />
            Call Primary Line
          </a>
          <a
            href="https://wa.me/923114100584"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ borderColor: 'rgba(37, 211, 102, 0.4)', color: '#25D366' }}
          >
            <FaWhatsapp />
            WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}