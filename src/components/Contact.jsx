import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section className="section" style={{ padding: '8rem 0' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'var(--text-primary)',
            color: 'var(--bg-color)',
            borderRadius: '24px'
          }}
        >
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 600 }}>Let's Collaborate</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '3rem', color: '#a0a0a0' }}>
            Ready to elevate your brand's Web3 presence? Whether it's UGC, video editing, or content strategy, I'm open to new opportunities.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <a href="https://twitter.com/messages/compose?recipient_id=your_twitter_id" target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
              padding: '1rem 2rem', background: 'var(--bg-color)', color: 'var(--text-primary)',
              borderRadius: '50px', fontSize: '1.1rem', fontWeight: 600,
              transition: 'transform 0.2s',
            }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <MessageCircle size={20} /> DM on Twitter
            </a>
            <a href="mailto:hello@example.com" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
              padding: '1rem 2rem', border: '1px solid #444', color: 'var(--bg-color)',
              borderRadius: '50px', fontSize: '1.1rem', fontWeight: 600,
              transition: 'background 0.2s',
            }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <Mail size={20} /> Send an Email
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
