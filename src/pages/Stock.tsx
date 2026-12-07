import { Link } from 'react-router-dom';
import { perfumeStock, whatsappLink } from '../config/site';
import { ArrowIcon } from '../components/icons';

export default function Stock() {
  return (
    <article className="stock-page">
      <header className="stock-page__head">
        <p className="eyebrow">Perfumes</p>
        <h1 className="stock-page__title">Stock disponible</h1>
        <p className="stock-page__desc">
          Estas son las fragancias que tenemos ahora mismo. Elige la tuya y escríbenos: te
          confirmamos precio, tamaño y envío.
        </p>
        <p className="stock-page__count">{perfumeStock.length} disponibles</p>
      </header>

      <div className="stock-grid">
        {perfumeStock.map((perfume, index) => (
          <article className="stock-card" key={perfume.id} id={perfume.id}>
            <div className="stock-card__media">
              <img
                src={perfume.image}
                alt={perfume.name}
                width={900}
                height={1125}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="stock-card__body">
              <span className="stock-card__index">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="stock-card__name">{perfume.name}</h2>
              <p className="stock-card__badge">
                <span className="stock-card__dot" aria-hidden="true" />
                Stock disponible
              </p>
              <a
                className="stock-card__cta"
                href={whatsappLink(`Hola ZAYR-K, me interesa ${perfume.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar
                <ArrowIcon />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="stock-page__foot">
        <Link to="/perfumes">← Volver a Perfumes</Link>
        <Link to="/sobre-nosotros">Sobre ZAYR-K →</Link>
      </div>
    </article>
  );
}
