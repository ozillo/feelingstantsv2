import './Footer.scss';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">

        {/* Marca central */}
        <div className="footer__brand">
          <img
            src="https://res.cloudinary.com/dw9b8eqmc/image/upload/v1720975766/FEELINGSTANTS/LOGOVANEWEB_rccf7i.png"
            alt="Feelingstants"
            className="footer__logo"
          />
          <span className="footer__name">Vanessa Ruiz</span>
          <span className="footer__sub">feelingstants</span>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Nav + contacto */}
        <div className="footer__grid">
          <div className="footer__col">
            <p className="footer__col-label">Navega</p>
            <nav className="footer__nav">
              <a href="#hero">Inicio</a>
              <a href="#about">Sobre mí</a>
              <a href="#proyectos">Proyectos</a>
            </nav>
          </div>

          <div className="footer__col footer__col--center">
            <p className="footer__quote">
              "Instantes efímeros.<br />Emociones permanentes."
            </p>
          </div>

          <div className="footer__col footer__col--right">
            <p className="footer__col-label">Contacto</p>
            <a href="mailto:hola@feelingstants.com" className="footer__link">
              hola@feelingstants.com
            </a>
            <a
              href="https://www.instagram.com/feelingstants"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link footer__link--ig"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth="0"/>
              </svg>
              @feelingstants
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <span>© {year} Vanessa Ruiz · Feelingstants</span>
          <span>Fotografía con alma</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
