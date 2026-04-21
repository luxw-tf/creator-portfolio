import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { useEffect } from 'react';

export default function Recognition() {
  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap-reverse', gap: '4rem', alignItems: 'center' }}>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ width: '100%', maxWidth: '400px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#fcfcfc' }}>
              <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/DW_C98jga4t/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14" style={{ background: '#FFF', border: '0', borderRadius: '3px', boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)', margin: '1px', maxWidth: '540px', minWidth: '326px', padding: '0', width: '99.375%', width: '-webkit-calc(100% - 2px)', width: 'calc(100% - 2px)' }}>
              </blockquote>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: '1 1 400px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <Award size={40} color="var(--text-primary)" />
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>Industry Recognition</h2>
            </div>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
              My dedication to the Web3 and Crypto space led to an official collaboration with CoinDCX.
            </p>
            <div style={{ padding: '2rem', background: 'var(--bg-color)', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 8px 30px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Top 5 Creator in India</h3>
              <p style={{ fontSize: '1.1rem', margin: 0 }}>
                Featured on the official CoinDCX Instagram and Twitter pages as one of the top creators nationwide. This milestone validates my approach to impactful content creation.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
