import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Services from './sections/Services.jsx';
import Contact from './sections/Contact.jsx';
import useScrollReveal from './hooks/useScrollReveal.js';
import StarField from './components/StarField.jsx';

export default function App() {
  useScrollReveal();

  return (
    <>
      <StarField />
      <a className="skip-link" href="#top">Skip to content</a>
      <Header />
      <main id="top" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
