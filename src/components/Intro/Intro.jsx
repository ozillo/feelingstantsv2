import { useEffect } from 'react';
import './Intro.scss';

const Intro = ({ onFinish }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden'; // bloquear scroll

    const timeout = setTimeout(() => {
      document.body.style.overflow = 'auto'; // desbloquear
      onFinish();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 2500);

    return () => {
      clearTimeout(timeout);
      document.body.style.overflow = 'auto';
    };
  }, [onFinish]);

  return (
    <div className="intro">
      <img
        src="https://res.cloudinary.com/dw9b8eqmc/image/upload/v1720975766/FEELINGSTANTS/LOGOVANEWEB_rccf7i.png"
        alt="Logo Feelinginstants"
        className="intro-logo"
      />
    </div>
  );
};

export default Intro;
