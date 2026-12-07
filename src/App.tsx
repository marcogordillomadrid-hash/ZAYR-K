import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import SiteFooter from './components/SiteFooter';
import CursorRing from './components/CursorRing';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import About from './pages/About';
import Stock from './pages/Stock';
import NotFound from './pages/NotFound';
import { categories } from './config/site';

export default function App() {
  return (
    <div className="app">
      <a className="skip" href="#main">
        Saltar al contenido
      </a>
      <CursorRing />
      <ScrollToTop />
      <Header />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          {categories.map((category) => (
            <Route
              key={category.id}
              path={category.path}
              element={<CategoryPage category={category} />}
            />
          ))}
          <Route path="/perfumes/stock" element={<Stock />} />
          <Route path="/sobre-nosotros" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <SiteFooter />
    </div>
  );
}
