import { motion } from 'framer-motion';
import { Users, MessageSquare, Lightbulb, PenTool } from 'lucide-react';

export default function Community() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '4rem' }}
        >
          <Users size={48} style={{ margin: '0 auto 1.5rem auto', color: 'var(--text-primary)' }} />
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Builder Base</h2>
          <p style={{ fontSize: '1.2rem' }}>
            A thriving community where I strategize content ideas, scripts, and growth strategies for the next generation of Web3 creators. It's more than just an audience; it's a movement.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {[
            { icon: <Lightbulb size={32} />, title: "Content Ideas", desc: "Generating viral, trend-setting concepts." },
            { icon: <PenTool size={32} />, title: "Script Writing", desc: "Crafting engaging hooks and storytelling." },
            { icon: <MessageSquare size={32} />, title: "Strategy", desc: "Long-term growth and audience retention." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              style={{ padding: '2rem', background: 'var(--bg-color)', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', textAlign: 'center' }}
            >
              <div style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
