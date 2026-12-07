import { Link } from 'react-router-dom';
import { categories } from '../config/site';
import { useInView } from '../hooks/useInView';
import { ArrowIcon } from './icons';

export default function CategoryGrid() {
  const { ref, inView } = useInView<HTMLDivElement>(0.08);

  return (
    <section className="collection" aria-labelledby="collection-title">
      <div className="collection__bar">
        <h2 className="eyebrow" id="collection-title">
          Colecciones
        </h2>
        <span className="eyebrow">04 categorías</span>
      </div>

      <div className={`grid${inView ? ' is-visible' : ''}`} ref={ref}>
        {categories.map((category) => (
          <Link key={category.id} to={category.path} className="cell" data-cursor="expand">
            <div className="cell__media">
              <img
                src={category.image}
                alt={category.imageAlt}
                width={1400}
                height={1000}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: category.imagePosition }}
              />
            </div>
            <div className="cell__scrim" aria-hidden="true" />

            <div className="cell__body">
              <span className="cell__index">{category.index}</span>
              <h3 className="cell__title">{category.title}</h3>
              <p className="cell__desc">{category.description}</p>
              <span className="cell__link">
                {category.linkLabel}
                <ArrowIcon />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
