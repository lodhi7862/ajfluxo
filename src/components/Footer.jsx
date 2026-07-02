import { Link } from 'react-scroll';
import {
  FaBolt, FaFacebookF, FaInstagram, FaLinkedinIn,
  FaTwitter, FaYoutube, FaHeart, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock
} from 'react-icons/fa';

const quickLinks = [
  { label: 'About Us', to: 'about' },
  { label: 'Products', to: 'products' },
  { label: 'Why Choose Us', to: 'why-us' },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Contact', to: 'contact' },
];

const productLinks = [
  'Bolts & Fasteners',
  'Electrical Cables',
  'Circuit Breakers',
  'Transformers',
  'Motors & Drives',
  'Control Panels',
];

const socialLinks = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#080D14', borderTop: '1px solid rgba(30,144,255,0.12)' }}>
      {/* Main Footer */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg">
                <FaBolt className="text-white text-lg" />
              </div>
              <div>
                <div className="font-bold text-xl text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  AJ <span className="gradient-text">FLUXO</span>
                </div>
                <div className="text-gray-500 text-[10px] tracking-widest uppercase">Electrical Solutions</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Powering industries with premium electrical solutions. Your trusted wholesale partner for all electrical components and equipment.
            </p>

            {/* Social Links */}
            <div className="flex gap-2.5 flex-wrap">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="social-icon-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Quick Links
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none' }}>
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    smooth
                    offset={-70}
                    duration={600}
                    className="footer-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(4px)';
                      e.currentTarget.style.color = 'var(--electric-blue)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.color = '';
                    }}
                  >
                    <span style={{ color: 'var(--electric-blue)', fontWeight: 'bold' }}>›</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Product Range
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none' }}>
              {productLinks.map((item) => (
                <li key={item}>
                  <span
                    className="footer-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      cursor: 'default',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(4px)';
                      e.currentTarget.style.color = 'var(--amber)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.color = '';
                    }}
                  >
                    <span style={{ color: 'var(--amber)', fontWeight: 'bold' }}>›</span>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Get In Touch
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(30, 144, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--electric-blue)',
                  marginTop: '2px'
                }}>
                  <FaPhone size={14} />
                </div>
                <div>
                  <p style={{ color: 'var(--mid-gray)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Phone / WhatsApp</p>
                  <a href="tel:+92-334-4903146" style={{ color: 'var(--white)', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}
                     onMouseEnter={(e) => e.target.style.color = 'var(--electric-blue)'}
                     onMouseLeave={(e) => e.target.style.color = 'var(--white)'}>
                    +92-334-4903146
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(255, 152, 0, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--amber)',
                  marginTop: '2px'
                }}>
                  <FaEnvelope size={14} />
                </div>
                <div>
                  <p style={{ color: 'var(--mid-gray)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Email Address</p>
                  <a href="mailto:awaisjavaied05@gmail.com" style={{ color: 'var(--white)', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s', wordBreak: 'break-all' }}
                     onMouseEnter={(e) => e.target.style.color = 'var(--electric-blue)'}
                     onMouseLeave={(e) => e.target.style.color = 'var(--white)'}>
                    awaisjavaied05@gmail.com
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(171, 71, 188, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#AB47BC',
                  marginTop: '2px'
                }}>
                  <FaMapMarkerAlt size={14} />
                </div>
                <div>
                  <p style={{ color: 'var(--mid-gray)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Address</p>
                  <p style={{ color: 'var(--white)', fontSize: '14px', margin: 0, lineHeight: '1.4' }}>
                    Industrial Area, Rawalpindi,<br />Punjab, Pakistan
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(38, 198, 218, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#26C6DA',
                  marginTop: '2px'
                }}>
                  <FaClock size={14} />
                </div>
                <div>
                  <p style={{ color: 'var(--mid-gray)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Business Hours</p>
                  <p style={{ color: 'var(--white)', fontSize: '14px', margin: 0, lineHeight: '1.4' }}>
                    Mon – Fri: 9 AM – 6 PM<br />Sat: 10 AM – 3 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="section-container py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-500 text-sm text-center sm:text-left">
              © {year} AJ FLUXO. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs flex items-center gap-1.5">
              Made with <FaHeart className="text-red-500 text-xs" /> for Pakistan's Industrial Sector
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
