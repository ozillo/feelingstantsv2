import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useLenis = () => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smooth: true,
      direction: 'vertical',
      gestureDirection: 'vertical',
      normalizeWheel: true,
      smoothTouch: false,
    });

    // Mantiene ScrollTrigger al tanto de la posición virtual de Lenis
    lenis.on('scroll', ScrollTrigger.update);

    // Deja que el ticker de GSAP conduzca el rAF de Lenis (evita dos loops compitiendo)
    const update = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);
};

export default useLenis;
