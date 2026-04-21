import Hero from './components/Hero';
import About from './components/About';
import Audience from './components/Audience';
import Recognition from './components/Recognition';
import Work from './components/Work';
import Community from './components/Community';
import Contact from './components/Contact';
import './index.css';

function App() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Audience />
        <Recognition />
        <Work />
        <Community />
        <Contact />
      </main>
      <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
        <p>&copy; {new Date().getFullYear()} Mannu | Content Creator Portfolio. Built with Vite + React.</p>
      </footer>
    </>
  )
}

export default App
