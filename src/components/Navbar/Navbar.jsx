import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import './Navbar.scss';

const Navbar = () => {
  const menuRef = useRef();
  const overlayRef = useRef();
  const tl = useRef();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);

    tl.current = gsap.timeline({ paused: true, reversed: true });

    tl.current
      .to(menuRef.current, {
        right: 0,
        duration: 0.4,
        ease: 'power2.out',
        onStart: () => (menuRef.current.style.pointerEvents = 'auto'),
      })
      .fromTo(
        overlayRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.3 },
        '-=0.2'
      );

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => {
    if (tl.current.reversed()) {
      tl.current.play();
      setIsOpen(true);
    } else {
      tl.current.reverse().then(() => {
        menuRef.current.style.pointerEvents = 'none';
        setIsOpen(false);
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (isMobile && tl.current && !tl.current.reversed()) {
        tl.current.reverse().then(() => {
          if (menuRef.current) {
            menuRef.current.style.pointerEvents = 'none';
            setIsOpen(false);
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  return (
    <>
      <header className="navbar">
        <div className="navbar__container">

          {/* Logo — izquierda */}
          <div className="navbar__logo">
            <img
              src="https://res.cloudinary.com/dw9b8eqmc/image/upload/v1720975766/FEELINGSTANTS/LOGOVANEWEB_rccf7i.png"
              alt="Feelingstants logo"
            />
          </div>

          {/* Marca — centro */}
          <div className="navbar__brand">
            <span className="navbar__brand-name">Vanessa Ruiz</span>
            <span className="navbar__brand-sub">feelingstants</span>
          </div>

          {/* Nav desktop — derecha */}
          {!isMobile && (
            <nav className="navbar__desktop">
              <a href="#hero">Inicio</a>
              <a href="#about">Sobre mí</a>
              <a href="#proyectos">Proyectos</a>
            </nav>
          )}

          {isMobile && (
            <div className={`navbar__bars ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
              <div />
              <div />
              <div />
            </div>
          )}
        </div>
      </header>

      {isMobile && (
        <nav className="navbar__menu" ref={menuRef}>
          <div className="navbar__overlay" ref={overlayRef}>
            <a href="#hero" onClick={toggleMenu}>Inicio</a>
            <a href="#about" onClick={toggleMenu}>Sobre mí</a>
            <a href="#proyectos" onClick={toggleMenu}>Proyectos</a>
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
