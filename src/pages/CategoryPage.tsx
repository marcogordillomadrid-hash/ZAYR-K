import { Link } from 'react-router-dom';
import { categories, perfumeStock, site, stockPath, type Category } from '../config/site';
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
            {category.id === 'perfumes' ? (
              <Link className="btn-ghost btn-ghost--sm" to={stockPath}>
                Ver stock disponible
                <ArrowIcon />
              </Link>
            ) : (
              <a
                className="btn-ghost btn-ghost--sm"
                href={site.contactWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir a ZAYR-K
                <ArrowIcon />
              </a>
            )}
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
            <Link className="stock__all" to={stockPath}>
              Ver con fotos →
            </Link>
          </div>

          <ul className="stock__list">
            {perfumeStock.map((perfume, index) => (
              <li key={perfume.id}>
                <Link className="stock__row" to={stockPath}>
                  <span className="stock__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="stock__name">{perfume.name}</span>
                  <span className="stock__cta">
                    Ver
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
