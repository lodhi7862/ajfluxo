import { motion } from 'framer-motion';
import ceoPhoto from '../assets/CEO_Image.png';

export default function CEOSection() {
  return (
    <section
      id="ceo"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0D1117 0%, #111827 100%)' }}
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mb-20"
          style={{ textAlign: 'center' }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-blue-400 font-semibold text-sm tracking-[0.3em] uppercase mb-5 block"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            CEO Message
          </motion.span>
          <h2 className="section-title text-white mb-4">
            Meet <span className="gradient-text">Our CEO</span>
          </h2>
          <div className="divider" style={{ marginLeft: 'auto', marginRight: 'auto' }} />
          <p className="section-subtitle mx-auto text-center">
            A message from the leader who drives our vision for reliable electrical supply,
            strategic growth, and customer-first value.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p
              className="text-blue-400 font-semibold uppercase text-xs sm:text-sm"
              style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '0.28em' }}
            >
              From the Desk of the CEO
            </p>

            <div
              className="rounded-[28px] border border-blue-400/10 overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                boxShadow: '0 24px 80px rgba(15, 23, 42, 0.45)',
                padding: '2.5rem 2.5rem 2rem',
              }}
            >
              <h3
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white"
                style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.01em', lineHeight: 1.2 }}
              >
                Leading with purpose and trust
              </h3>
              <p
                className="text-blue-300 uppercase text-xs font-semibold"
                style={{ letterSpacing: '0.24em', fontFamily: "'Outfit', sans-serif", marginTop: '0.6rem' }}
              >
                Vision, Service &amp; Reliability
              </p>

              <div style={{ marginTop: '2rem' }}>
                <p
                  className="text-gray-200"
                  style={{
                    fontSize: '1.0625rem',
                    lineHeight: '1.85',
                    letterSpacing: '0.005em',
                    marginBottom: '1.25rem',
                  }}
                >
                  At AJ FLUXO, our mission is simple: to make the best electrical wholesale
                  products available with consistency, transparency, and service excellence.
                  Every decision is guided by our commitment to customers, partners, and the
                  communities we serve.
                </p>
                <p
                  className="text-gray-200"
                  style={{ fontSize: '1.0625rem', lineHeight: '1.85', letterSpacing: '0.005em' }}
                >
                  We believe great relationships are built on reliability, fast response, and
                  products that perform under pressure. This is more than a business — it is a
                  promise to support your projects with premium supply, honest advice, and a
                  team that treats your requirements like its own.
                </p>
              </div>

              <div
                className="border-t border-blue-400/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                style={{ marginTop: '2.25rem', paddingTop: '1.75rem' }}
              >
                <div>
                  <p
                    className="text-white text-lg sm:text-xl font-semibold"
                    style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.005em' }}
                  >
                    Ahmed Javed
                  </p>
                  <p className="text-gray-400 text-sm" style={{ letterSpacing: '0.01em', marginTop: '0.25rem' }}>
                    Founder &amp; CEO, AJ FLUXO
                  </p>
                </div>
                <div
                  className="inline-flex items-center justify-center rounded-full bg-blue-500/10 border border-blue-400/15 text-blue-200 text-xs sm:text-sm font-semibold text-center"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    letterSpacing: '0.01em',
                    padding: '0.6rem 1.25rem',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Building trust through quality and service
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
          >
            <div className="ceo-photo-card overflow-hidden rounded-[32px] p-2 animate-float-up max-w-[520px] w-full">
              <img
                src={ceoPhoto}
                alt="CEO portrait"
                className="w-full h-auto object-cover rounded-[30px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}