import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/icons';

export default function NotFound() {
  return (
    <div className="not-found">
      <p className="eyebrow">Error 404</p>
      <h1>Esta página no existe.</h1>
      <p>El enlace puede haber cambiado o la página aún no está publicada.</p>
      <Link to="/" className="btn-ghost">
        Volver al inicio
        <ArrowIcon />
      </Link>
    </div>
  );
}
