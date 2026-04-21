import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { useEffect } from 'react';

export default function Audience() {
  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: '1 1 400px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <Camera size={40} color="#E1306C" />
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>Building the Audience</h2>
            </div>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
              I believe in growing organically through high-quality UGC and viral content. Through my masterclasses and consistent value delivery, I've built a strong foundation:
            </p>
            <ul style={{ listStyleType: 'none', padding: 0, fontSize: '1.2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.5rem', color: '#1DA1F2' }}>✦</span>
                <strong>1k+</strong> Organic Twitter Growth
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.5rem', color: '#E1306C' }}>✦</span>
                <strong>5k+</strong> Instagram Community
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ width: '100%', maxWidth: '400px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#fcfcfc' }}>
              <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DW0fXdIAcZr/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14" style={{ background: '#FFF', border: '0', borderRadius: '3px', boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)', margin: '1px', maxWidth: '540px', minWidth: '326px', padding: '0', width: '99.375%', width: '-webkit-calc(100% - 2px)', width: 'calc(100% - 2px)' }}>
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
