import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav, site } from '../config/site';
import Sigil from './Sigil';
import MobileMenu from './MobileMenu';
import SearchPanel from './SearchPanel';
import CartPanel from './CartPanel';
import AccountPanel from './AccountPanel';
import { BagIcon, MenuIcon, SearchIcon, UserIcon } from './icons';

type PanelId = 'search' | 'cart' | 'account' | null;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState<PanelId>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setPanel(null);
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const locked = panel !== null || menuOpen;
    document.body.classList.toggle('is-locked', locked);
    return () => document.body.classList.remove('is-locked');
  }, [panel, menuOpen]);

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="micro">
          <p>{site.announcement.left}</p>
          <p className="micro__right">{site.announcement.right}</p>
        </div>

        <div className="header__bar">
          <Link to="/" className="logo" aria-label="ZAYR-K — Inicio">
            <Sigil className="logo__sigil" />
            <span className="logo__word">{site.name}</span>
          </Link>

          <nav className="nav" aria-label="Navegación principal">
            {nav.map((item) => (
              <NavLink key={item.path} to={item.path} end={item.path === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setPanel('search')}
              aria-label="Buscar"
              aria-haspopup="dialog"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--account"
              onClick={() => setPanel('account')}
              aria-label="Cuenta"
              aria-haspopup="dialog"
            >
              <UserIcon />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setPanel('cart')}
              aria-label="Carrito"
              aria-haspopup="dialog"
            >
              <BagIcon />
            </button>
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchPanel open={panel === 'search'} onClose={() => setPanel(null)} />
      <CartPanel open={panel === 'cart'} onClose={() => setPanel(null)} />
      <AccountPanel open={panel === 'account'} onClose={() => setPanel(null)} />
    </>
  );
}
