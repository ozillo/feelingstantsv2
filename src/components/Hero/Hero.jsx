import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import './Hero.scss';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const taglineRef = useRef();
  const lineRef = useRef();
  const scrollHintRef = useRef();

  useEffect(() => {
    const split = new SplitType(taglineRef.current, {
      types: 'words',
      wordClass: 'hero-word',
    });

    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo(
      split.words,
      { opacity: 0, y: 40, filter: 'blur(8px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.08,
        duration: 1,
        ease: 'power3.out',
      }
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: 'power2.inOut' },
        '-=0.4'
      )
      .fromTo(
        scrollHintRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      );

    return () => split.revert();
  }, []);

  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__tagline" ref={taglineRef}>
          Instantes efímeros.<br />Emociones permanentes.
        </h1>
        <div className="hero__line" ref={lineRef}></div>
      </div>
      <div className="hero__scroll-hint" ref={scrollHintRef}>
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
