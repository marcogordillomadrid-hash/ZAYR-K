import { Link } from 'react-router-dom';
import { nav, site } from '../config/site';
import Sigil from './Sigil';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <Link to="/" className="logo" aria-label="ZAYR-K — Inicio">
            <Sigil className="logo__sigil" />
            <span className="logo__word">{site.name}</span>
          </Link>
          <p className="footer__tagline">
            Ropa, perfumes, tecnología y zapatillas. Diseño oscuro, materiales honestos y una
            identidad que no necesita ruido.
          </p>
          <a className="footer__mail link-underline" href={`mailto:${site.contactEmail}`}>
            {site.contactEmail}
          </a>
          <a className="footer__phone" href={site.contactPhoneHref}>
            {site.contactPhone}
          </a>
        </div>

        <nav className="footer__links" aria-label="Navegación del pie">
          {nav.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} ZAYR-K</span>
        <span>Envíos a toda España · Precios en EUR</span>
      </div>
    </footer>
  );
}
