import { useRef, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { hero } from '../config/site';
import { ArrowIcon } from './icons';
import Sigil from './Sigil';

export default function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = mediaRef.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.setProperty('--ry', `${x * 3.2}deg`);
    element.style.setProperty('--rx', `${-y * 3.2}deg`);
  };

  const handleLeave = () => {
    const element = mediaRef.current;
    if (!element) return;
    element.style.setProperty('--ry', '0deg');
    element.style.setProperty('--rx', '0deg');
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow hero__eyebrow">{hero.eyebrow}</p>

        <h1 className="hero__title" id="hero-title">
          {hero.titleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>

        <p className="hero__subtitle">{hero.subtitle}</p>

        <Link to={hero.ctaPath} className="btn-ghost" data-cursor="expand">
          {hero.ctaLabel}
          <ArrowIcon />
        </Link>
      </div>

      <div className="hero__media" ref={mediaRef} onMouseMove={handleMove} onMouseLeave={handleLeave}>
        <div className="hero__frame">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={1400}
            height={2100}
            decoding="async"
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />

        <span className="hero__stamp" aria-hidden="true">
          <Sigil />
        </span>

        <div className="hero__caption">
          <Link to={hero.captionPath} className="hero__caption-link">
            <span className="hero__caption-index">01</span>
            <span>{hero.caption}</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
