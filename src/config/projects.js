
import exhibidor from '../assets/gatorade-exhibidor.png';
import venusTira from '../assets/venus-tira.png';
import electrolitDisplay from '../assets/electrolit-display.png';

export const projects = [
  {
    id: 'exhibidor',
    number: '01',
    category: 'EXHIBICIÓN',
    title: 'Exhibidor Gatorade de alto flujo.',
    subtitle: 'Exhibidor de piso para hidratación',
    description:
      'Exhibidor de piso para Gatorade diseñado para zonas de alto tránsito. Combina estructura reforzada y gráfica frontal para aumentar visibilidad y rotación en temporada promocional.',
    image: exhibidor,
    imageAlt: 'Exhibidor de piso Gatorade desarrollado por POPART',
    materials: [
      'Cartón corrugado microcanal',
      'Impresión offset laminada',
      'Refuerzo en poliestireno para carga',
    ],
    background: '#fff0c5',
    accent: '#0758c9',
    concept: true,
  },
  {
    id: 'tira',
    number: '02',
    category: 'VISIBILIDAD',
    title: 'Tira de impulso Venus para rastrillos.',
    subtitle: 'Tira colgante para rastrillos Venus',
    description:
      'Tira de impulso para rastrillos Venus diseñada para ganar visibilidad vertical en anaquel de cuidado personal. Facilita activaciones rápidas y refuerza la compra por impulso cerca de la categoría.',
    image: venusTira,
    imageAlt: 'Tira de impulso de rastrillos Venus desarrollada por POPART',
    materials: [
      'Polietileno de alta densidad (PEAD)',
      'Impresión UV de alta definición',
      'Sistema de sujeción con ganchos reforzados',
    ],
    background: '#ffd9e7',
    accent: '#e73535',
    concept: true,
  },
  {
    id: 'display',
    number: '03',
    category: 'PUNTO DE COMPRA',
    title: 'Display Electrolit para caja.',
    subtitle: 'Display de mostrador de alta rotación',
    description:
      'Display de mostrador para Electrolit orientado al punto de pago. Diseñado para comunicar promociones de forma inmediata y sostener inventario en espacios compactos.',
    image: electrolitDisplay,
    imageAlt: 'Display de mostrador Electrolit desarrollado por POPART',
    materials: [
      'Cartón caple calibre 24',
      'Impresión offset con barniz',
      'Armado autoensamblable',
    ],
    background: '#dfeeff',
    accent: '#e73535',
    concept: true,
  },
];
