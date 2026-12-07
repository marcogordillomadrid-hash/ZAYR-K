import { Link } from 'react-router-dom';
import { categories, perfumeStock, site, whatsappLink, type Category } from '../config/site';
import { ArrowIcon } from '../components/icons';

type CategoryPageProps = {
  category: Category;
};

export default function CategoryPage({ category }: CategoryPageProps) {
  const currentIndex = categories.findIndex((item) => item.id === category.id);
  const next = categories[(currentIndex + 1) % categories.length];

  return (
    <article className="category">
      <div className="category__grid">
        <div className="category__media">
          <img
            src={category.image}
            alt={category.imageAlt}
            width={1400}
            height={1000}
            style={{ objectPosition: category.imagePosition }}
            decoding="async"
          />
        </div>

        <div className="category__info">
          <p className="eyebrow">Colección {category.index}</p>
          <h1 className="category__title">{category.title}</h1>
          <p className="category__desc">{category.description}</p>

          <div className="notice">
            <p className="eyebrow">
              {category.id === 'perfumes' ? 'Stock disponible' : 'Catálogo en preparación'}
            </p>
            <p>
              {category.id === 'perfumes'
                ? 'Estas son las fragancias que tenemos ahora mismo. Escríbenos y te confirmamos precio, tamaño y envío.'
                : 'La colección completa se publicará en esta página. Si quieres consultar disponibilidad o recibir el aviso de lanzamiento, escríbenos y te respondemos.'}
            </p>
            <p>
              También puedes llamarnos al{' '}
              <a className="notice__phone" href={site.contactPhoneHref}>
                {site.contactPhone}
              </a>
              .
            </p>
            <a
              className="btn-ghost btn-ghost--sm"
              href={site.contactWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir a ZAYR-K
              <ArrowIcon />
            </a>
          </div>

          <nav className="category__nav" aria-label="Navegación de colecciones">
            <Link to="/">← Volver al inicio</Link>
            <Link to={next.path}>{next.title} →</Link>
          </nav>
        </div>
      </div>

      {category.id === 'perfumes' && (
        <section className="stock" aria-labelledby="stock-title">
          <div className="stock__head">
            <h2 className="eyebrow" id="stock-title">
              Fragancias con stock
            </h2>
            <span className="eyebrow">{perfumeStock.length} disponibles</span>
          </div>

          <ul className="stock__list">
            {perfumeStock.map((perfume, index) => (
              <li key={perfume}>
                <span className="stock__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="stock__name">{perfume}</span>
                <a
                  className="stock__cta"
                  href={whatsappLink(`Hola ZAYR-K, me interesa ${perfume}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar
                  <ArrowIcon />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
