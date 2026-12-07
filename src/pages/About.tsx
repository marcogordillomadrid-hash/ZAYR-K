import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/icons';
import { site } from '../config/site';

export default function About() {
  return (
    <div className="page">
      <header className="page__head">
        <p className="eyebrow">Sobre nosotros</p>
        <h1>Diseñado en silencio.</h1>
      </header>

      <div className="page__body">
        <p className="lede">
          ZAYR-K es una marca española de ropa, perfumes, tecnología y zapatillas. Trabajamos con
          una idea sencilla: piezas que no necesitan explicarse.
        </p>

        <div className="page__cols">
          <p>
            La identidad de ZAYR-K se construye sobre el contraste: negro profundo, tipografía
            precisa y una dirección fotográfica editorial. Nada sobra. Cada pieza se elige por su
            caída, su textura y su capacidad de envejecer bien.
          </p>
          <p>
            No perseguimos tendencias de temporada. Preferimos un catálogo corto, revisado y
            coherente, donde la ropa, la fragancia y la tecnología comparten el mismo criterio
            visual. La tienda online se está preparando para publicar la colección completa.
          </p>
        </div>

        <ul className="principles">
          <li>
            <span>01</span>
            <h2>Menos, mejor</h2>
            <p>Un catálogo breve y deliberado. Si una pieza no aporta, no entra.</p>
          </li>
          <li>
            <span>02</span>
            <h2>Material y caída</h2>
            <p>
              Seleccionamos tejidos por cómo se comportan puestos: peso, estructura y textura antes
              que estampado.
            </p>
          </li>
          <li>
            <span>03</span>
            <h2>Transparencia</h2>
            <p>
              Mostramos plazos, condiciones y precios reales. Sin urgencias artificiales ni
              promesas que no podamos cumplir.
            </p>
          </li>
        </ul>

        <section className="page__contact" aria-labelledby="contacto-title">
          <p className="eyebrow" id="contacto-title">
            Contacto
          </p>
          <div className="page__contact-links">
            <a href={site.contactPhoneHref}>{site.contactPhone}</a>
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </div>
        </section>

        <Link to="/ropa" className="btn-ghost">
          Explorar colección
          <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}
