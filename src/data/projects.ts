/**
 * Proyectos y experiencias disponibles en el portafolio.
 */

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle?: string;
  headline?: string;
  status: string;
  summary: string;
  role: string;
  tags: string[];
  href: string | null;
  linkLabel: string | null;
  processHref?: string;
  featured?: boolean;
  demo?: 'aula' | 'inventario' | 'factura';
}

export const projects: ProjectItem[] = [
  {
    id: 'twoescode',
    title: 'TwoesCode',
    headline: 'Una academia en 16 bits.',
    status: 'En producción',
    summary: 'TwoesCode es una academia de Python, SQL y C++ donde cada reto devuelve los resultados de tus pruebas.',
    role: 'Dirijo el desarrollo técnico, compruebo los cambios y mantengo el servidor.',
    tags: ['Python', 'SQL', 'C++', 'VPS'],
    href: 'https://www.twoescode.com/',
    linkLabel: 'Visitar TwoesCode',
    featured: true,
    demo: 'aula',
  },
  {
    id: 'heladeria-memimo',
    title: 'Heladería Memimo',
    shortTitle: 'Memimo',
    headline: 'Del mostrador al inventario.',
    status: 'Privado · En producción',
    summary: 'El sistema interno de Heladería Memimo conecta las ventas con el inventario y el cierre diario.',
    role: 'Analicé la operación y dirigí el desarrollo con agentes hasta su puesta en producción.',
    tags: ['A medida', 'Inventario', 'SQL'],
    href: null,
    linkLabel: null,
    processHref: '#flujo',
    demo: 'inventario',
  },
  {
    id: 'laboratorio-sunat',
    title: 'API de SUNAT',
    headline: 'El viaje de un comprobante.',
    status: 'En pruebas',
    summary: 'Pruebo flujos de facturación electrónica para mis sistemas.',
    role: 'Desarrollo el prototipo y pruebo la validación de datos y el manejo de respuestas.',
    tags: ['API SUNAT', 'Python', 'Automatización'],
    href: null,
    linkLabel: null,
    demo: 'factura',
  },
];

