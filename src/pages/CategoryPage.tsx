import { Link } from 'react-router-dom';
import { categories, site, type Category } from '../config/site';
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
            <p className="eyebrow">Catálogo en preparación</p>
            <p>
              La colección completa se publicará en esta página. Si quieres consultar disponibilidad
              o recibir el aviso de lanzamiento, escríbenos y te respondemos.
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
    </article>
  );
}
