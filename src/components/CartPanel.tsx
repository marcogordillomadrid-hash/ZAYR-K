import { Link } from 'react-router-dom';
import Panel from './Panel';
import { ArrowIcon, BagIcon } from './icons';

type CartPanelProps = {
  open: boolean;
  onClose: () => void;
};

export default function CartPanel({ open, onClose }: CartPanelProps) {
  return (
    <Panel open={open} onClose={onClose} title="Carrito" titleId="cart-title">
      <div className="panel__empty">
        <BagIcon className="panel__empty-icon" width={34} height={34} />
        <p className="panel__empty-title">Tu carrito está vacío</p>
        <p>
          La compra online se activará al conectar la pasarela de pago. Mientras tanto, puedes
          explorar las colecciones.
        </p>
        <Link to="/ropa" className="btn-ghost btn-ghost--sm" onClick={onClose}>
          Explorar colección
          <ArrowIcon />
        </Link>
      </div>
    </Panel>
  );
}
