/**
 * Single source of truth for the storefront copy.
 *
 * Commercial data (shipping times, support hours, contact address) is defined
 * here so it can be updated without touching layout code. Only statements that
 * are true for the business should be published: do not invent delivery times
 * or prices.
 */

export type CategoryId = 'ropa' | 'perfumes' | 'tecnologia' | 'zapatillas';

export type Category = {
  id: CategoryId;
  index: string;
  path: string;
  title: string;
  description: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
};

export const site = {
  name: 'ZAYR-K',
  tagline: 'Built to stand out.',
  contactEmail: 'hola@zayr-k.com', // TODO: sustituir por el correo real de la marca.
  announcement: {
    left: 'Envíos a toda España · plazo y coste se calculan en el checkout',
    right: 'Atención al cliente · lun–vie',
  },
};

export const nav = [
  { label: 'Inicio', path: '/' },
  { label: 'Ropa', path: '/ropa' },
  { label: 'Perfumes', path: '/perfumes' },
  { label: 'Tecnología', path: '/tecnologia' },
  { label: 'Zapatillas', path: '/zapatillas' },
  { label: 'Sobre nosotros', path: '/sobre-nosotros' },
];

export const hero = {
  eyebrow: 'Nueva colección',
  titleLines: ['Built to', 'stand out.'],
  subtitle: 'Discover the world of ZAYR-K.',
  ctaLabel: 'Explorar colección',
  ctaPath: '/ropa',
  image: '/images/hero.jpg',
  imageAlt:
    'Modelo con sudadera oversized negra de ZAYR-K, fotografía editorial con luz lateral',
  caption: 'Sudadera oversized · negro',
  captionPath: '/ropa',
};

export const categories: Category[] = [
  {
    id: 'ropa',
    index: '01',
    path: '/ropa',
    title: 'Ropa ZAYR-K',
    description: 'Estilo, calidad y actitud.',
    linkLabel: 'Ver colección',
    image: '/images/ropa.jpg',
    imageAlt: 'Sudadera oversized negra de ZAYR-K sobre modelo',
    imagePosition: '50% 28%',
  },
  {
    id: 'perfumes',
    index: '02',
    path: '/perfumes',
    title: 'Perfumes',
    description: 'Fragancias únicas.',
    linkLabel: 'Descubrir',
    image: '/images/perfumes.jpg',
    imageAlt: 'Frasco de perfume sobre una superficie oscura',
    imagePosition: '50% 55%',
  },
  {
    id: 'tecnologia',
    index: '03',
    path: '/tecnologia',
    title: 'Tecnología',
    description: 'Innovación en tus manos.',
    linkLabel: 'Explorar',
    image: '/images/tecnologia.jpg',
    imageAlt: 'Auriculares inalámbricos negros en un entorno oscuro',
    imagePosition: '50% 50%',
  },
  {
    id: 'zapatillas',
    index: '04',
    path: '/zapatillas',
    title: 'Zapatillas',
    description: 'Pasos hacia el futuro.',
    linkLabel: 'Ver modelos',
    image: '/images/zapatillas.jpg',
    imageAlt: 'Zapatilla de perfil sobre fondo negro, fotografía de estudio',
    imagePosition: '50% 50%',
  },
];

export const services = [
  {
    id: 'shipping',
    label: 'Envíos',
    detail: 'Plazo y coste se muestran en el checkout.',
    icon: 'truck',
  },
  {
    id: 'secure',
    label: 'Compra segura',
    detail: 'Pago a través de pasarela certificada.',
    icon: 'shield',
  },
  {
    id: 'support',
    label: 'Atención al cliente',
    detail: 'Lunes a viernes, respuesta en 24 h laborables.',
    icon: 'headset',
  },
  {
    id: 'returns',
    label: 'Devoluciones',
    detail: '14 días naturales desde la entrega.',
    icon: 'return',
  },
] as const;

export type SearchEntry = {
  title: string;
  description: string;
  path: string;
  keywords: string[];
};

export const searchIndex: SearchEntry[] = [
  {
    title: 'Ropa ZAYR-K',
    description: 'Estilo, calidad y actitud.',
    path: '/ropa',
    keywords: ['ropa', 'sudadera', 'hoodie', 'oversized', 'negro', 'prenda'],
  },
  {
    title: 'Perfumes',
    description: 'Fragancias únicas.',
    path: '/perfumes',
    keywords: ['perfume', 'fragancia', 'colonia', 'aroma', 'frasco'],
  },
  {
    title: 'Tecnología',
    description: 'Innovación en tus manos.',
    path: '/tecnologia',
    keywords: ['tecnologia', 'auriculares', 'audio', 'dispositivos', 'accesorios'],
  },
  {
    title: 'Zapatillas',
    description: 'Pasos hacia el futuro.',
    path: '/zapatillas',
    keywords: ['zapatillas', 'sneakers', 'calzado', 'suela', 'deporte'],
  },
  {
    title: 'Sobre nosotros',
    description: 'La identidad y el criterio de ZAYR-K.',
    path: '/sobre-nosotros',
    keywords: ['marca', 'nosotros', 'historia', 'zayr-k', 'identidad'],
  },
];

export const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const findCategory = (id: CategoryId) =>
  categories.find((category) => category.id === id);
