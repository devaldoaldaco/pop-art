
import exhibidorImage from '../assets/hero.png';
import danglersImage from '../assets/dangler.png';
import tirasImage from '../assets/tira.png';
import displaysImage from '../assets/display.png';

export const products = [
  {
    id: 'exhibidores',
    name: 'Exhibidores',
    title: 'EXHIBIDOR DE PISO',
    description: 'Exhibición de alto impacto para tu marca.',
    details: [
      'Cartón corrugado',
      'Estructura metálica',
      'Gráfica personalizada',
    ],
    image: exhibidorImage,
    color: '#0758c9',
  },
  {
    id: 'danglers',
    name: 'Danglers',
    title: 'DANGLERS',
    description: 'Comunicación que destaca en el punto de venta.',
    details: [
      'Diseños personalizados',
      'Materiales ligeros',
      'Impresión de alta calidad',
    ],
    image: danglersImage,
    color: '#e73535',
  },
  {
    id: 'tiras',
    name: 'Tiras de impulso',
    title: 'TIRAS DE IMPULSO',
    description: 'Visibilidad y rotación en el anaquel.',
    details: [
      'Diseño a medida',
      'Material resistente',
      'Exhibición estratégica',
    ],
    image: tirasImage,
    color: '#ffcf00',
  },
  {
    id: 'displays',
    name: 'Displays',
    title: 'DISPLAYS',
    description: 'Tu marca presente en cada espacio.',
    details: [
      'Soluciones de mostrador',
      'Materiales personalizados',
      'Producción a medida',
    ],
    image: displaysImage,
    color: '#171b25',
  },
];
