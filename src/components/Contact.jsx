import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock,
  FaWhatsapp, FaPaperPlane, FaCheckCircle,
} from 'react-icons/fa';

const contactDetails = [
  { icon: FaPhone,        label: 'Phone',          value: '+92-300-1234567',        sub: 'Call us directly',    href: 'tel:+923001234567',               color: '#1E90FF' },
  { icon: FaWhatsapp,     label: 'WhatsApp',       value: '+92-300-1234567',        sub: 'Chat with us',        href: 'https://wa.me/923001234567',      color: '#25D366' },
  { icon: FaEnvelope,     label: 'Email',          value: 'info@ajfluxo.com',       sub: 'We reply within 24h', href: 'mailto:info@ajfluxo.com',         color: '#FF9800' },
  { icon: FaMapMarkerAlt, label: 'Address',        value: 'Industrial Area, Rawalpindi', sub: 'Punjab, Pakistan',    href: null,                              color: '#AB47BC' },
  { icon: FaClock,        label: 'Business Hours', value: 'Mon – Fri: 9 AM – 6 PM',sub: 'Sat: 10 AM – 3 PM',   href: null,                              color: '#26C6DA' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      console.log('📬 AJ FLUXO Contact Form Submission:', formData);
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D1117 0%, #111827 100%)' }}
    >
      {/* BG glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(30,144,255,0.06) 0%, transparent 70%)' }}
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
            Get In Touch
          </motion.span>
          <h2 className="section-title text-white mb-4">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <div className="divider" style={{ marginLeft: 'auto', marginRight: 'auto' }} />
          <p className="section-subtitle mx-auto text-center">
            Have a bulk order requirement or a technical query? Our team is ready to assist
            you every step of the way.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">

          {/* ── Form — 3 cols ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 16 }}
                  className="flex flex-col items-center justify-center text-center py-16 gap-5"
                >
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-24 h-24 rounded-full bg-green-500/15 border border-green-400/25 flex items-center justify-center"
                  >
                    <FaCheckCircle className="text-green-400 text-4xl" />
                  </motion.div>
                  <h3 className="text-white font-bold text-2xl" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    Message Sent!
                  </h3>
                  <p className="text-gray-400 max-w-sm text-base leading-relaxed">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    className="btn-outline mt-4 text-sm px-8 py-3"
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className="text-white font-bold text-2xl mb-8" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    Send Us a Message
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 }}
                      className="form-group"
                    >
                      <label className="form-label" htmlFor="contact-name">Full Name *</label>
                      <input
                        id="contact-name" name="name" type="text"
                        className="form-input" placeholder="Your full name"
                        value={formData.name} onChange={handleChange} required
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.22 }}
                      className="form-group"
                    >
                      <label className="form-label" htmlFor="contact-phone">Phone Number</label>
                      <input
                        id="contact-phone" name="phone" type="tel"
                        className="form-input" placeholder="+92-300-0000000"
                        value={formData.phone} onChange={handleChange}
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.29 }}
                    className="form-group mb-6"
                  >
                    <label className="form-label" htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email" name="email" type="email"
                      className="form-input" placeholder="your@email.com"
                      value={formData.email} onChange={handleChange} required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.36 }}
                    className="form-group mb-6"
                  >
                    <label className="form-label" htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject" name="subject" type="text"
                      className="form-input" placeholder="e.g. Bulk order inquiry, Product availability"
                      value={formData.subject} onChange={handleChange}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.43 }}
                    className="form-group mb-8"
                  >
                    <label className="form-label" htmlFor="contact-message">Message *</label>
                    <textarea
                      id="contact-message" name="message"
                      className="form-input form-textarea"
                      placeholder="Describe your requirement, quantities, and any specific product details..."
                      value={formData.message} onChange={handleChange} required
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={loading}
                    className="btn-primary w-full justify-center py-4 text-base"
                  >
                    {loading ? (
                      <span className="flex items-center gap-3">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <span>Sending your message...</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-3">
                        <FaPaperPlane />
                        Send Message
                      </span>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* ── Contact Details — 2 cols ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-2 flex flex-col"
          >
            <h3 className="text-white font-bold text-2xl mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Contact Information
            </h3>
            <p className="text-gray-400 mb-8 text-base" style={{ lineHeight: '1.7' }}>
              Reach out through any channel that suits you best. Our team is ready to assist
              with all your electrical procurement needs.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contactDetails.map(({ icon: Icon, label, value, sub, href, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.55 }}
                  whileHover={{ x: 6, scale: 1.02 }}
                >
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="flex items-start gap-5 p-5 rounded-2xl border border-white/5 bg-white/3 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300 group"
                    >
                      <div
                        className="w-12 h-12 min-w-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{ background: `${color}1A` }}
                      >
                        <Icon style={{ color }} className="text-lg group-hover:scale-110 transition-transform" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-widest mb-1.5 font-semibold">
                          {label}
                        </p>
                        <p className="text-white font-semibold text-base mb-0.5">{value}</p>
                        <p className="text-gray-500 text-sm">{sub}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-5 p-5 rounded-2xl border border-white/5 bg-white/3">
                      <div className="w-12 h-12 min-w-12 rounded-xl flex items-center justify-center" style={{ background: `${color}1A` }}>
                        <Icon style={{ color }} className="text-lg" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-widest mb-1.5 font-semibold">{label}</p>
                        <p className="text-white font-semibold text-base mb-0.5">{value}</p>
                        <p className="text-gray-500 text-sm">{sub}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
