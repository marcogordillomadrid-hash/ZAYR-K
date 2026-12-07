import Panel from './Panel';
import { UserIcon } from './icons';
import { site } from '../config/site';

type AccountPanelProps = {
  open: boolean;
  onClose: () => void;
};

export default function AccountPanel({ open, onClose }: AccountPanelProps) {
  return (
    <Panel open={open} onClose={onClose} title="Cuenta" titleId="account-title">
      <div className="panel__empty">
        <UserIcon className="panel__empty-icon" width={34} height={34} />
        <p className="panel__empty-title">Área de cliente</p>
        <p>
          El acceso a cuentas y pedidos estará disponible cuando la tienda se conecte a la
          plataforma de pago y envíos.
        </p>
        <p>
          ¿Necesitas algo ahora? Escríbenos a{' '}
          <a className="link-underline" href={`mailto:${site.contactEmail}`}>
            {site.contactEmail}
          </a>
          .
        </p>
      </div>
    </Panel>
  );
}
