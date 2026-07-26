import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import './Gallery.scss';

gsap.registerPlugin(ScrollTrigger);

const emotions = [
  {
    id: 'calma',
    title: 'Calma',
    subtitle: 'En la quietud, el alma respira',
    images: [
      'https://picsum.photos/id/1015/600/900',
      'https://picsum.photos/id/1016/600/900',
      'https://picsum.photos/id/1025/600/900',
      'https://picsum.photos/id/1040/600/900',
    ],
  },
  {
    id: 'conexiones',
    title: 'Conexiones',
    subtitle: 'Los instantes que nos unen',
    images: [
      'https://picsum.photos/id/1035/600/900',
      'https://picsum.photos/id/1041/600/900',
      'https://picsum.photos/id/1050/600/900',
      'https://picsum.photos/id/1062/600/900',
    ],
  },
  {
    id: 'felicidad',
    title: 'Felicidad',
    subtitle: 'La luz que habitamos',
    images: [
      'https://picsum.photos/id/1070/600/900',
      'https://picsum.photos/id/1084/600/900',
      'https://picsum.photos/id/1090/600/900',
      'https://picsum.photos/id/1080/600/900',
    ],
  },
  {
    id: 'contemplacion',
    title: 'Contemplación',
    subtitle: 'Detenerse ante lo que nos asombra',
    images: [
      'https://picsum.photos/id/1043/600/900',
      'https://picsum.photos/id/1048/600/900',
      'https://picsum.photos/id/1055/600/900',
      'https://picsum.photos/id/1060/600/900',
    ],
  },
];

const EmotionSection = ({ emotion }) => {
  const titleRef = useRef();
  const rowRef = useRef();
  const imgsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    gsap.fromTo(
      imgsRef.current,
      { opacity: 0, y: 40, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rowRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <div className="projects__emotion">
      <div className="projects__emotion-header" ref={titleRef}>
        <h3 className="projects__emotion-title">{emotion.title}</h3>
        <p className="projects__emotion-subtitle">{emotion.subtitle}</p>
      </div>

      <div className="projects__row" ref={rowRef}>
        {emotion.images.map((src, i) => (
          <div
            className="projects__item"
            key={`${emotion.id}-${i}`}
            ref={el => (imgsRef.current[i] = el)}
          >
            <img src={src} alt={`${emotion.title} ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
};

const Gallery = () => {
  const sectionRef = useRef();
  const headingRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <section className="projects" ref={sectionRef} id="proyectos">
      <div className="projects__header" ref={headingRef}>
        <div className="projects__label">catálogo</div>
        <h2 className="projects__title">Proyectos Personales</h2>
        <p className="projects__intro">
          Cada imagen nace de una emoción. Aquí las encontrarás por lo que transmiten.
        </p>
      </div>

      <div className="projects__emotions">
        {emotions.map(emotion => (
          <EmotionSection key={emotion.id} emotion={emotion} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
