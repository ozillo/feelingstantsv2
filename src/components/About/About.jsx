import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import './About.scss';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const manifestoRef = useRef();
  const bioRef = useRef();
  const photoRef = useRef();
  const contactRef = useRef();

  useEffect(() => {
    // Manifesto text animation
    const splitManifesto = new SplitType(manifestoRef.current, {
      types: 'words',
      wordClass: 'about-word',
    });

    gsap.fromTo(
      splitManifesto.words,
      { opacity: 0, y: 20, filter: 'blur(4px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.03,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Photo reveal
    gsap.fromTo(
      photoRef.current,
      { opacity: 0, scale: 0.95, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: photoRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Bio text animation
    const splitBio = new SplitType(bioRef.current, {
      types: 'words',
      wordClass: 'about-word',
    });

    gsap.fromTo(
      splitBio.words,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.03,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: bioRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Contact
    gsap.fromTo(
      contactRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: contactRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      splitManifesto.revert();
      splitBio.revert();
    };
  }, []);

  return (
    <section className="about" id="about">

      {/* — Manifesto — */}
      <div className="about__manifesto">
        <div className="about__manifesto-inner">
          <div className="about__section-label">feelingstants</div>
          <p ref={manifestoRef} className="about__manifesto-text">
            Feelingstants nace de la emoción, de la observación y de la necesidad de inmortalizar
            instantes efímeros en los que la luz, el lugar y la emoción coinciden. Intento que cada
            imagen transmita aquello que siento de la forma más sincera.
            A través del visor busco momentos de belleza silenciosa, transformándolos en imágenes
            que hagan sentir. Me fascina pensar que las fotografías puedan transmitir autenticidad
            y sensibilidad. No persigo fotografías de postal, sino miradas que comuniquen, gestos
            que conmuevan, paisajes que acaricien y luces que atraviesen. Me gusta susurrar historias
            e inmortalizar esos instantes que me invitan a detenerme y que, quizás, también hagan
            detenerse a quien los contempla. Con la cámara entre las manos conecto profundamente con
            mi alrededor, anclándome al presente tan efímero. Con feelingstants nació una forma de
            vida, de expresión y una manera de relacionarme con el mundo.
          </p>
        </div>
      </div>

      {/* — Sobre mí — */}
      <div className="about__profile">
        <div className="about__photo-wrap" ref={photoRef}>
          <div className="about__photo">
            {/* Reemplaza la URL con la foto de Vanessa con la cámara */}
            <img
              src="https://res.cloudinary.com/dw9b8eqmc/image/upload/v1720975766/FEELINGSTANTS/LOGOVANEWEB_rccf7i.png"
              alt="Vanessa Ruiz — Feelingstants"
            />
            <div className="about__photo-overlay" />
          </div>
          <div className="about__photo-deco" />
        </div>

        <div className="about__bio">
          <div className="about__section-label">sobre mí</div>
          <h2 className="about__bio-title">Hola, soy Vanessa</h2>
          <p ref={bioRef} className="about__bio-text">
            Santfeliuenca de nacimiento, de adopción vilafranquina. Neuropsicóloga conectada
            profundamente con las emociones y sensibilidad de las personas de mi alrededor.
            Amante de todo aquello que me hace vibrar, sentir y emocionarme. Devora libros y
            adicta a capturar momentos. Feelingstants nace de la pandemia y las largas horas
            para descubrir un mundo nuevo.
          </p>
        </div>
      </div>

      {/* — Contacto — */}
      <div className="about__contact" ref={contactRef}>
        <a
          href="mailto:hola@feelingstants.com"
          className="about__contact-link"
        >
          hola@feelingstants.com
        </a>
        <a
          href="https://www.instagram.com/feelingstants"
          target="_blank"
          rel="noopener noreferrer"
          className="about__contact-link about__contact-link--ig"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="about__ig-icon">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth="0"/>
          </svg>
          @feelingstants
        </a>
      </div>

    </section>
  );
};

export default About;
