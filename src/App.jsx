import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Intro from './components/Intro/Intro';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Gallery from './components/Gallery/Gallery';
import './styles/main.scss';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <Navbar />

      {showIntro ? (
        <Intro onFinish={() => setShowIntro(false)} />
      ) : (
        <main>
          <section id="hero">
            <Hero />
          </section>

          <About />

          <Gallery />
        </main>
      )}
    </>
  );
}

export default App;
