import { useEffect } from 'react';
import './AnimatedIntro.scss';
import gsap from 'gsap';

const AnimatedIntro = () => {
  useEffect(() => {
    const handleMouseMove = (evt) => {
      const mouseX = evt.clientX;
      const mouseY = evt.clientY;

      gsap.set('.cursor', {
        x: mouseX,
        y: mouseY,
      });

      gsap.to('.shape', {
        x: mouseX,
        y: mouseY,
        stagger: -0.1,
        ease: 'power3.out',
      });
    };

    document.body.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.body.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <div className="cursor"></div>

      <div className="shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>

        <div className="content">
          <h1>Feelingstants</h1>
        </div>
      </div>
    </>
  );
};

export default AnimatedIntro;
