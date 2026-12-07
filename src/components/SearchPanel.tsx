import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Panel from './Panel';
import { SearchIcon } from './icons';
import { normalize, searchIndex } from '../config/site';

type SearchPanelProps = {
  open: boolean;
  onClose: () => void;
};

export default function SearchPanel({ open, onClose }: SearchPanelProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const term = normalize(query.trim());
  const results = term
    ? searchIndex.filter((entry) =>
        [entry.title, entry.description, ...entry.keywords].some((value) =>
          normalize(value).includes(term),
        ),
      )
    : searchIndex;

  return (
    <Panel open={open} onClose={onClose} title="Buscar" titleId="search-title" className="panel--search">
      <label className="search__field">
        <SearchIcon className="search__icon" />
        <span className="visually-hidden">Buscar en ZAYR-K</span>
        <input
          className="search__input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ropa, perfumes, zapatillas…"
          autoComplete="off"
        />
      </label>

      <p className="search__hint">
        {term ? `${results.length} resultado${results.length === 1 ? '' : 's'}` : 'Explora las colecciones'}
      </p>

      {results.length > 0 ? (
        <ul className="search__results">
          {results.map((entry) => (
            <li key={entry.path} className="search__result">
              <Link to={entry.path} onClick={onClose}>
                <span>
                  <strong>{entry.title}</strong>
                  <span>{entry.description}</span>
                </span>
                <span className="search__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="panel__empty">
          <p className="panel__empty-title">Sin resultados</p>
          <p>El catálogo completo se publicará próximamente. Prueba con otra palabra.</p>
        </div>
      )}
    </Panel>
  );
}
