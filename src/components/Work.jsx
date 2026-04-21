import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function Work() {
  useEffect(() => {
    if (window.twttr) {
      window.twttr.widgets.load();
    }
  }, []);

  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '3rem' }}
        >
          <PlayCircle size={48} style={{ margin: '0 auto 1.5rem auto' }} />
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Featured Work</h2>
          <p style={{ fontSize: '1.2rem' }}>
            High-impact storytelling and visual editing. Here are some of my top-performing pieces on X.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ minHeight: '300px' }}
          >
            <blockquote className="twitter-tweet" data-theme="light">
              <a href="https://twitter.com/i/status/2045141445573759105"></a>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ minHeight: '300px' }}
          >
            <blockquote className="twitter-tweet" data-theme="light">
              <a href="https://twitter.com/i/status/2043603951325737167"></a>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
