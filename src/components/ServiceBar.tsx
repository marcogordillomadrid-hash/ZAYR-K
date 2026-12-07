import { services } from '../config/site';
import { iconMap } from './icons';

export default function ServiceBar() {
  return (
    <section className="services" aria-label="Servicios y garantías">
      <div className="services__inner">
        {services.map((service) => {
          const Icon = iconMap[service.icon];
          return (
            <div className="service" key={service.id}>
              <Icon />
              <div>
                <p className="service__label">{service.label}</p>
                <p className="service__detail">{service.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
