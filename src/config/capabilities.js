
import diseno from '../assets/diseno.png';
import impresion from '../assets/impresion.png';
import corte from '../assets/corte.png';
import armado from '../assets/armado.png';
import entrega from '../assets/entrega.png';

export const capabilities = [
  {
    id: 'diseno',
    number: '01',
    title: 'DISEÑO',
    subtitle: 'Todo comienza con una idea.',
    description:
      'Desarrollamos propuestas visuales y estructurales adaptadas a la identidad de cada marca y a las necesidades del punto de venta.',
    tags: [
      'Diseño conceptual',
      'Ingeniería estructural',
      'Personalización',
    ],
    image: diseno,
    imageAlt: 'Plano técnico del display POPART',
    color: '#ffcf00',
  },
  {
    id: 'impresion',
    number: '02',
    title: 'IMPRESIÓN',
    subtitle: 'La identidad cobra vida.',
    description:
      'Aplicamos la identidad gráfica sobre el material en plano, integrando colores, elementos visuales y acabados personalizados.',
    tags: [
      'Gráfica personalizada',
      'Impresión',
      'Acabados visuales',
    ],
    image: impresion,
    imageAlt: 'Lámina de polipropileno impresa con gráficos POPART',
    color: '#0758c9',
  },
  {
    id: 'corte',
    number: '03',
    title: 'CORTE',
    subtitle: 'Precisión en cada detalle.',
    description:
      'Realizamos los cortes y troquelados necesarios para obtener las piezas que conformarán la estructura del exhibidor.',
    tags: [
      'Corte de precisión',
      'Troquelado',
      'Preparación de piezas',
    ],
    image: corte,
    imageAlt: 'Máquina de corte trabajando sobre una lámina impresa',
    color: '#e73535',
  },
  {
    id: 'armado',
    number: '04',
    title: 'ARMADO',
    subtitle: 'Las piezas toman forma.',
    description:
      'Doblamos y ensamblamos los componentes hasta convertir el material impreso y cortado en una solución de exhibición funcional.',
    tags: [
      'Doblado',
      'Ensamblaje',
      'Revisión de estructura',
    ],
    image: armado,
    imageAlt: 'Display POPART armado con gráficos azules, amarillos y rojos',
    color: '#ffcf00',
  },
  {
    id: 'entrega',
    number: '05',
    title: 'ENTREGA',
    subtitle: 'Listo para llegar al punto de venta.',
    description:
      'Preparamos los exhibidores terminados para su distribución, cuidando su presentación y protección durante el traslado.',
    tags: [
      'Preparación de pedidos',
      'Empaque',
      'Distribución',
    ],
    image: entrega,
    imageAlt: 'Camión POPART cargado con displays para distribución',
    color: '#0758c9',
  },
];
