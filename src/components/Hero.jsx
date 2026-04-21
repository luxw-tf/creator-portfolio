import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="section hero-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4rem' }}>
          <div style={{ flex: '1 1 400px' }}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: 300, lineHeight: 1.1 }}
            >
              hey,<br />
              <span style={{ fontWeight: 700 }}>I'm Mannu</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '400px' }}
            >
              Specializing in Web3, Crypto, and impactful UGC. Transforming ideas into engaging digital experiences.
            </motion.p>
          </div>
          <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <img
                src="/creator_portrait.png"
                alt="Content Creator"
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  borderRadius: '24px',
                  boxShadow: '0 24px 48px rgba(0,0,0,0.08)'
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
