import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>The Journey</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
            Over the last 3+ years, I've immersed myself in the world of video editing and content creation. I specialize in crafting engaging visuals and telling stories that resonate, both for my clients and my own personal brand.
          </p>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-primary)', fontWeight: 500 }}>
            🏆 Winner of numerous content creation bounties across the Web3 ecosystem.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
