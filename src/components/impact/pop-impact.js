
import { LitElement, html, css } from 'lit';
import * as THREE from 'three';

import panoramaImage from '../../assets/1.jpeg';
import './pop-360-viewer.js';

// Coordenadas aproximadas en la imagen original
// de 1024 x 512 píxeles.
// Ajusta x/y si cambia la imagen o el punto de enfoque.

const IMAGE_WIDTH = 1024;
const IMAGE_HEIGHT = 512;



const PRODUCTS = [
  {
    id: 'dangler',
    name: 'Dangler',
    x: 553 / 1024,
    y: 194 / 512,
    description:
      'Comunicación visual que atrae miradas desde cualquier ángulo.',
    details: [
      'Diseños personalizados',
      'Materiales ligeros',
      'Gran impacto visual',
    ],
  },
  {
    id: 'tira',
    name: 'Tira de impulso',
    x: 935 / 1024,
    y: 318 / 512,
    description:
      'Aprovecha cada espacio disponible en el anaquel.',
    details: [
      'Exhibición estratégica',
      'Materiales resistentes',
      'Diseño a medida',
    ],
  },
  {
    id: 'exhibidor',
    name: 'Exhibidor de piso',
    x: 673 / 1024,
    y: 308 / 512,
    description:
      'Haz que tu producto sea protagonista en el punto de venta.',
    details: [
      'Estructuras personalizadas',
      'Exhibición de alto impacto',
      'Producción a medida',
    ],
  },
  {
    id: 'display',
    name: 'Display de mostrador',
    x: 267 / 1024,
    y: 358 / 512,
    description:
      'Conecta con el consumidor en el momento de compra.',
    details: [
      'Soluciones compactas',
      'Gráfica personalizada',
      'Diseño funcional',
    ],
  },
];



// Conversión de coordenadas de imagen a cámara.
// Asume una textura equirectangular completa.

function imageToCamera(x, y) {
  return {
    yaw: ((0.5 - x / IMAGE_WIDTH) * 360 + 360) % 360,
    pitch: (0.5 - y / IMAGE_HEIGHT) * 180,
  };
}

// Dirección tridimensional hacia la que mira la cámara.

function directionFromAngles(yaw, pitch) {
  const yawRad = THREE.MathUtils.degToRad(yaw);
  const pitchRad = THREE.MathUtils.degToRad(pitch);

  return new THREE.Vector3(
    Math.sin(yawRad) * Math.cos(pitchRad),
    Math.sin(pitchRad),
    -Math.cos(yawRad) * Math.cos(pitchRad)
  );
}

const PRODUCT_POSITIONS = PRODUCTS.map((product) => {
  const camera = imageToCamera(product.x, product.y);

  return {
    ...product,
    ...camera,
    direction: directionFromAngles(
      camera.yaw,
      camera.pitch
    ),
  };
});

export class PopImpact extends LitElement {
  static properties = {
    activeProductId: { state: true },
    showHint: { state: true },
  };

  constructor() {
    super();

    this.activeProductId = null;
    this.showHint = true;

    // Tolerancia angular total desde el centro.
    this.detectionTolerance = 9;
  }

  get activeProduct() {
    return PRODUCT_POSITIONS.find(
      (product) => product.id === this.activeProductId
    ) ?? null;
  }

  
handleCameraChange(event) {
const { x, y } = event.detail;
console.log('Centro de cámara:', {
  x: Math.round(x * 1024),
  y: Math.round(y * 512),
});

if (!Number.isFinite(x) || !Number.isFinite(y)) {
    return;
}

let nearestProduct = null;
let nearestDistance = Infinity;

for (const product of PRODUCTS) {
    // La imagen se repite horizontalmente
    // en el panorama 360°.

    const dx = Math.abs(x - product.x);
    const wrappedDx = Math.min(dx, 1 - dx);

    const dy = Math.abs(y - product.y);

    // Distancia angular aproximada sobre la esfera.
    const latitude = (0.5 - product.y) * Math.PI;

    const horizontal = wrappedDx * 360 *
    Math.cos(latitude);

    const vertical = dy * 180;

    const distance = Math.hypot(
    horizontal,
    vertical
    );

    if (distance < nearestDistance) {
    nearestDistance = distance;
    nearestProduct = product;
    }
}

const nextId =
    nearestDistance <= 12
    ? nearestProduct.id
    : null;

if (this.activeProductId !== nextId) {
    this.activeProductId = nextId;
}
}


  handleInteraction() {
    this.showHint = false;
  }

  static styles = css`
    :host {
      display: block;
      min-height: 100dvh;

      --impact-red: #e73535;
      --impact-blue: #0758c9;
      --impact-yellow: #ffcf00;
      --hero-red: #e73535;
      --impact-black: #171b25;
      --impact-white: #f8f8f6;

      color: var(--impact-black);
      background: var(--impact-white);
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .impact {
      width: min(100% - 80px, 1600px);
      min-height: 100dvh;
      margin: 0 auto;
      padding: 100px 0;
    }

    .statement-title {
      margin: 0;

      font-size: clamp(34px, 3.25vw, 55px);
      font-weight: 900;
      line-height: 1.03;
      letter-spacing: -0.055em;

      text-transform: uppercase;
      text-wrap: balance;
    }

    .statement-title span {
      display: block;

      margin-top: 3px;

      color: var(--hero-red);

      font-style: italic;
      font-weight: 900;
    }

    .heading {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      align-items: end;
      gap: 60px;
      margin-bottom: 35px;
    }

    .eyebrow {
      display: inline-flex;
      align-items: flex-start;
      gap: 12px;

      margin-bottom: 38px;

      font-size: 14px;
      font-weight: 900;
      letter-spacing: 0.2em;
      line-height: 1.5;
      text-transform: uppercase;
    }

    .eyebrow::before {
      content: '+';

      color: var(--hero-red);

      font-size: 34px;
      font-weight: 300;
      line-height: 1;
    }

    h2 {
      margin: 0;
      font-size: clamp(38px, 5vw, 76px);
      font-weight: 900;
      font-style: italic;
      letter-spacing: -0.065em;
      line-height: 0.98;
      text-transform: uppercase;
    }

    h2 span {
      color: var(--impact-red);
    }

    .description {
      max-width: 430px;
      margin: 0;
      padding-left: 24px;
      border-left: 2px solid var(--impact-black);
      font-size: 17px;
      line-height: 1.65;
    }

    .experience {
      position: relative;
      width: 100%;
      height: min(70vw, 720px);
      min-height: 480px;
      overflow: hidden;
      border-radius: 16px;
      isolation: isolate;
      background: var(--impact-black);
    }

    pop-360-viewer {
      display: block;
      width: 100%;
      height: 100%;
    }

    .experience-label {
      position: absolute;
      top: 20px;
      left: 20px;
      z-index: 5;

      padding: 12px 18px;
      border-radius: 999px;
      background: white;

      font-size: 12px;
      font-weight: 800;
      pointer-events: none;
    }

    /* MANITA ANIMADA */

    .drag-hint {
      position: absolute;
      left: 50%;
      top: 50%;
      z-index: 8;

      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;

      transform: translate(-50%, -50%);
      pointer-events: none;
    }

    .drag-hand {
      display: grid;
      place-items: center;

      width: 80px;
      height: 80px;
      border-radius: 50%;

      background: rgba(255, 255, 255, 0.95);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);

      animation: hand-drag 2.2s ease-in-out infinite;
    }

    .drag-hand svg {
      width: 38px;
      height: 38px;
      stroke: var(--impact-black);
      stroke-width: 1.8;
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .drag-text {
      padding: 10px 18px;
      border-radius: 999px;

      background: var(--impact-black);
      color: white;

      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-align: center;
    }

    @keyframes hand-drag {
      0% {
        transform: translateX(35px) scale(1);
      }

      15% {
        transform: translateX(35px) scale(0.9);
      }

      65% {
        transform: translateX(-35px) scale(0.9);
      }

      85%,
      100% {
        transform: translateX(-35px) scale(1);
      }
    }

    /* PUNTO CENTRAL DE ENFOQUE */

    .crosshair {
      position: absolute;
      left: 50%;
      top: 50%;
      z-index: 3;

      width: 28px;
      height: 28px;

      transform: translate(-50%, -50%);
      pointer-events: none;
    }

    .crosshair::before,
    .crosshair::after {
      content: '';
      position: absolute;
      background: rgba(255, 255, 255, 0.9);
    }

    .crosshair::before {
      width: 1px;
      height: 28px;
      left: 50%;
    }

    .crosshair::after {
      width: 28px;
      height: 1px;
      top: 50%;
    }

    /* FICHA DEL PRODUCTO */

    .product-info {
      position: absolute;
      right: 24px;
      bottom: 24px;
      z-index: 6;

      width: min(330px, calc(100% - 48px));
      padding: 26px;

      border-radius: 14px;
      background: rgba(255, 255, 255, 0.97);
      box-shadow: 0 15px 45px rgba(0, 0, 0, 0.15);

      animation: card-enter 350ms ease both;
    }

    .product-number {
      display: block;
      margin-bottom: 14px;
      color: var(--impact-red);

      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.12em;
    }

    .product-info h3 {
      margin: 0 0 12px;

      font-size: 28px;
      font-weight: 900;
      letter-spacing: -0.05em;
      line-height: 1.05;
    }

    .product-info p {
      margin: 0 0 20px;
      font-size: 14px;
      line-height: 1.5;
    }

    .product-details {
      display: grid;
      gap: 10px;

      padding: 16px 0 0;
      margin: 0;

      border-top: 1px solid #dedede;
      list-style: none;
    }

    .product-details li {
      display: flex;
      align-items: baseline;
      gap: 10px;
      font-size: 12px;
    }

    .product-details li::before {
      content: '+';
      color: var(--impact-red);
      font-weight: 900;
      font-size: 17px;
    }

    @keyframes card-enter {
      from {
        opacity: 0;
        transform: translateY(15px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* NAVEGACIÓN */

    .products-nav {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1px;

      margin-top: 20px;
      background: #d7d7d7;
      border: 1px solid #d7d7d7;
    }

    .product-button {
      position: relative;
      min-width: 0;
      padding: 22px 15px;

      border: 0;
      background: white;
      color: var(--impact-black);

      cursor: pointer;
      text-align: left;
      font: inherit;

      transition: background 250ms ease;
    }

    .product-button:hover {
      background: #f0f0f0;
    }

    .product-button.active {
      background: #fff3f3;
    }

    .product-button.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--impact-red);
    }

    .button-number {
      display: block;
      margin-bottom: 10px;

      color: var(--impact-red);
      font-size: 12px;
      font-weight: 900;
    }

    .button-name {
      display: block;
      font-size: 14px;
      font-weight: 800;
      text-transform: uppercase;
    }

    button:focus-visible {
      outline: 3px solid var(--impact-blue);
      outline-offset: -4px;
    }

    /* RESPONSIVE */

    @media (max-width: 900px) {
      .impact {
        width: calc(100% - 48px);
        padding: 75px 0;
      }

      .heading {
        grid-template-columns: 1fr;
        gap: 25px;
      }

      .description {
        max-width: 600px;
      }
    }

    @media (max-width: 700px) {
      .impact {
        width: calc(100% - 32px);
        padding: 60px 0;
      }

      h2 {
        font-size: clamp(36px, 9vw, 55px);
      }

      .description {
        font-size: 14px;
      }

      .experience {
        height: 550px;
      }

      .experience-label {
        top: 12px;
        left: 12px;
        font-size: 10px;
      }

      .drag-hand {
        width: 65px;
        height: 65px;
      }

      .product-info {
        right: 12px;
        bottom: 12px;
        width: calc(100% - 24px);
        padding: 18px;
      }

      .product-info h3 {
        font-size: 23px;
      }

      .product-info p {
        margin-bottom: 10px;
        font-size: 12px;
      }

      .product-details {
        gap: 5px;
        padding-top: 10px;
      }

      .products-nav {
        display: flex;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
      }

      .product-button {
        flex: 0 0 155px;
        scroll-snap-align: start;
      }

      .button-name {
        font-size: 12px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `;

  renderProductInfo() {
    const product = this.activeProduct;

    if (!product) return '';

    const index = PRODUCTS.findIndex(
      (item) => item.id === product.id
    );

    return html`
      <aside
        class="product-info"
        aria-label="Información del producto"
      >
        <span class="product-number">
          PRODUCTO ${String(index + 1).padStart(2, '0')}
          / ${String(PRODUCTS.length).padStart(2, '0')}
        </span>

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <ul class="product-details">
          ${product.details.map(
            (detail) => html`
              <li>${detail}</li>
            `
          )}
        </ul>
      </aside>
    `;
  }

  render() {
    return html`
      <section
        class="impact"
        id="experiencia"
        aria-labelledby="impact-title"
      >
        <div class="heading">
          <div>
            <span class="eyebrow">
              Retail <br> Experience 360°
            </span>

            <h2 id="statement-title">
              No lo imagines.
              <span>Descubre el impacto.</span>
            </h2>
          </div>

          <p class="description">
            Explora un supermercado virtual y descubre
            cómo nuestras soluciones de material POP
            transforman cada espacio comercial.
          </p>
        </div>

        <div class="experience">
          <pop-360-viewer
            .src=${panoramaImage}
            @camera-change=${this.handleCameraChange}
            @viewer-interaction=${this.handleInteraction}
          ></pop-360-viewer>

          <div class="experience-label">
            POPART / RETAIL EXPERIENCE 360°
          </div>

          <div class="crosshair" aria-hidden="true"></div>

          ${this.showHint
            ? html`
                <div class="drag-hint" aria-hidden="true">
                  <div class="drag-hand">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 13V6a2 2 0 0 1 4 0v5" />
                      <path d="M12 11V9a2 2 0 0 1 4 0v3" />
                      <path d="M16 12a2 2 0 0 1 4 0v4" />
                      <path
                        d="M8 12 6.5 10.5a2 2 0 0 0-3 2.6l4.2 6A5 5 0 0 0 12 21h3a5 5 0 0 0 5-5"
                      />
                    </svg>
                  </div>

                  <span class="drag-text">
                    ARRASTRA PARA EXPLORAR
                  </span>
                </div>
              `
            : ''}

          ${this.renderProductInfo()}
        </div>

      </section>
    `;
  }
}

customElements.define('pop-impact', PopImpact);
