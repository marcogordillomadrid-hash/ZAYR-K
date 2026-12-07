import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { CloseIcon } from './icons';
import { nav, site } from '../config/site';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="menu" role="dialog" aria-modal="true" aria-label="Menú">
      <div className="menu__head">
        <span className="logo__word">{site.name}</span>
        <button ref={closeRef} type="button" className="panel__close" onClick={onClose} aria-label="Cerrar menú">
          <CloseIcon />
        </button>
      </div>

      <nav className="menu__nav" aria-label="Navegación principal">
        {nav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className="menu__link"
            onClick={onClose}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="menu__meta">
        <span>{site.announcement.left}</span>
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </div>
    </div>,
    document.body,
  );
}
