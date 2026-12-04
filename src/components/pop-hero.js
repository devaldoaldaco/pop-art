
import { LitElement, html, css } from 'lit';
import { keyed } from 'lit/directives/keyed.js';

import { products } from '../data/products.js';
import './pop-product-menu.js';

export class PopHero extends LitElement {
  static properties = {
    imageLoaded: { state: true },
    selectedId: { state: true },
    videoReady: { state: true },
    videoFailed: { state: true },
  };

  constructor() {
    super();

    this.imageLoaded = false;
    this.selectedId = products[0]?.id ?? 'exhibidores';
    this.videoReady = false;
    this.videoFailed = false;

    this.prefersReducedMotion = false;

    this.handleDiscoverNavigation =
      this.handleDiscoverNavigation.bind(this);
  }

  get selectedProduct() {
    return (
      products.find((product) => product.id === this.selectedId) ??
      products[0]
    );
  }

  connectedCallback() {
    super.connectedCallback();

    this.prefersReducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
  }

  onProductChange(event) {
    const id = event.detail?.id;

    if (id === this.selectedId) return;

    const exists = products.some(
      (product) => product.id === id
    );

    if (!exists) return;

    this.imageLoaded = false;
    this.videoReady = false;
    this.videoFailed = false;
    this.selectedId = id;
  }

  onVideoReady(event) {
    if (this.prefersReducedMotion) return;

    const video = event.currentTarget;

    video
      .play()
      .then(() => {
        if (
          video ===
          this.renderRoot.querySelector('.product-video')
        ) {
          this.videoReady = true;
        }
      })
      .catch(() => {
        this.videoReady = false;
      });
  }

  onVideoError() {
    this.videoFailed = true;
    this.videoReady = false;
  }

  handleImageLoad() {
    this.imageLoaded = true;
  }

  handleDiscoverNavigation(event) {
    event.preventDefault();

    const href = '#capacidades';

    const localRoot = this.getRootNode();
    const pageRoot = localRoot?.host?.getRootNode?.();

    const roots = [
      localRoot,
      pageRoot,
      document,
    ].filter(
      (root, index, array) =>
        root && array.indexOf(root) === index
    );

    let target = null;

    for (const root of roots) {
      if (typeof root.querySelector !== 'function') continue;

      target =
        root.querySelector(href) ||
        root.querySelector('pop-capabilities');

      if (target) break;
    }

    if (!target) {
      window.location.hash = href;
      return;
    }

    const header = document.querySelector('pop-header');
    const offset = (header?.offsetHeight || 88) + 12;

    const top =
      target.getBoundingClientRect().top +
      window.scrollY -
      offset;

    window.scrollTo({
      top: Math.max(top, 0),
      behavior: this.prefersReducedMotion
        ? 'auto'
        : 'smooth',
    });

    window.history.replaceState(null, '', href);
  }

  static styles = css`
    :host {
      display: block;

      --product-menu-height: 130px;
      --hero-blue: #0758c9;
      --hero-yellow: #ffcf00;
      --hero-red: #e73535;
      --hero-black: #171b25;
      --hero-white: #f8f8f6;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    /* HERO */

    .hero {
      position: relative;

      min-height: min(850px, 100svh);
      min-height: max(680px, min(850px, 100svh));

      background: var(--hero-white);
      color: var(--hero-black);

      overflow: hidden;
      isolation: isolate;
    }

    .hero-shell {
      display: block;
    }

    .hero-inner {
      position: relative;

      width: min(100% - 80px, 1600px);
      min-height: inherit;
      margin: 0 auto;

      display: grid;
      grid-template-columns: 1fr 1.12fr 1fr;
      align-items: center;
      gap: 10px;

      z-index: 2;
    }

    /* FIGURAS GEOMÉTRICAS */

    .geometry {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 0;
    }

    .geometry-yellow {
      position: absolute;

      width: clamp(300px, 39vw, 650px);
      height: clamp(400px, 57vw, 850px);

      background: var(--hero-yellow);

      top: -39%;
      left: 52%;

      transform: rotate(-33deg);
      border-radius: 4px;

      animation: yellow-enter 1.2s ease-out both;
    }

    .geometry-blue {
      position: absolute;

      width: clamp(450px, 62vw, 1000px);
      height: clamp(330px, 42vw, 650px);

      right: -17%;
      bottom: -45%;

      border-radius: 50%;
      background: var(--hero-blue);

      transform: rotate(-20deg);

      animation: blue-enter 1.3s ease-out both;
    }

    .geometry-circle {
      position: absolute;

      width: min(60vw, 800px);
      aspect-ratio: 1;

      left: 50%;
      top: 50%;

      transform: translate(-50%, -50%);

      border: 1px solid rgba(20, 25, 35, 0.13);
      border-radius: 50%;
    }

    .geometry-circle::after {
      content: '';

      position: absolute;
      inset: 13%;

      border: 1px solid rgba(20, 25, 35, 0.08);
      border-radius: 50%;
    }

    .geometry-star {
      position: absolute;

      width: clamp(56px, 5.2vw, 90px);
      aspect-ratio: 1;

      opacity: 0.9;
      user-select: none;
    }

    .geometry-star::before,
    .geometry-star::after {
      content: '';

      position: absolute;
      left: 50%;
      top: 50%;

      background: var(--hero-black);
      transform: translate(-50%, -50%);
    }

    .geometry-star::before {
      width: 100%;
      height: 1px;
    }

    .geometry-star::after {
      width: 1px;
      height: 100%;
    }

    .geometry-star-one {
      top: 2%;
      right: 1%;
    }

    .geometry-star-two {
      bottom: 8%;
      left: 50%;
      transform: translateX(-50%);
      width: clamp(32px, 2.9vw, 50px);
    }

    /* TEXTO IZQUIERDO */

    .hero-intro {
      position: relative;
      z-index: 4;

      align-self: center;
      flex-shrink: 0;

      max-width: 390px;

      animation: reveal 850ms 100ms both;
    }

    .eyebrow {
      display: inline-flex;
      align-items: flex-start;
      gap: 12px;

      margin-bottom: 48px;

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

    .intro-decoration {
      display: inline-block;

      margin-bottom: 8px;

      color: var(--hero-red);

      font-size: 42px;
      font-weight: 900;
      letter-spacing: -0.2em;
      line-height: 0.8;
    }

    .intro-title {
      margin: 0;
      max-width: 390px;

      padding-left: 2rem;

      font-size: clamp(25px, 2.15vw, 36px);
      font-weight: 400;
      letter-spacing: -0.045em;
      line-height: 1.13;
      text-wrap: pretty;
    }

    .discover-link {
      display: inline-flex;
      align-items: center;
      gap: 16px;

      margin-top: 20px;
      padding-left: 2rem;

      font-size: 14px;
      font-weight: 700;

      text-decoration: none;
      color: inherit;
    }

    .discover-icon {
      display: grid;
      place-items: center;

      width: 46px;
      height: 46px;

      border: 1px solid currentColor;
      border-radius: 50%;

      font-size: 22px;
      font-weight: 400;

      transition:
        color 250ms ease,
        background 250ms ease,
        transform 250ms ease;
    }

    .discover-link:hover .discover-icon {
      color: white;
      background: var(--hero-black);
      transform: rotate(45deg);
    }

    /* PRODUCTO CENTRAL */

    .hero-product {
      position: relative;

      display: flex;
      justify-content: center;
      align-items: center;

      height: 100%;
      min-width: 0;

      z-index: 3;
    }

    .product-image {
      position: relative;
      display: block;

      width: min(135%, 680px);
      max-height: 680px;

      object-fit: contain;

      filter: drop-shadow(
        12px 28px 22px rgba(0, 0, 0, 0.16)
      );

      opacity: 0;

      transform: translateY(45px) scale(0.94);

      transition:
        opacity 700ms ease,
        transform 1s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .product-image.loaded {
      opacity: 1;
      transform: translateY(0) scale(1);

      animation: product-float 7s ease-in-out 1s infinite;
    }

    /* VIDEO DEL PRODUCTO */

    .product-video {
      position: absolute;

      width: min(135%, 680px);
      max-height: 680px;
      aspect-ratio: 1;

      object-fit: contain;

      opacity: 0;
      pointer-events: none;

      transition: opacity 450ms ease;
    }

    .product-video.ready {
      opacity: 1;
    }

    /* ETIQUETA TÉCNICA */

    .product-callout {
      position: absolute;
      z-index: 5;

      left: -40%;
      bottom: 30%;

      width: auto;

      color: var(--hero-black);

      animation: reveal 850ms 350ms both;
    }

    .product-callout-title {
      display: block;

      font-size: 17px;
      font-weight: 900;
      line-height: 1.05;
      letter-spacing: -0.04em;
    }

    .product-callout-detail {
      display: block;

      margin-top: 10px;

      font-size: 12px;
      font-weight: 400;
      line-height: 1.35;
    }

    .product-callout-line {
      position: absolute;

      left: 100%;
      top: 31px;

      width: clamp(105px, 12vw, 190px);
      height: 58px;

      overflow: visible;
      pointer-events: none;
    }

    /* TEXTO DERECHO */

    .hero-statement {
      position: relative;
      z-index: 4;

      align-self: center;
      justify-self: end;

      width: 100%;
      max-width: 410px;

      animation: reveal 850ms 250ms both;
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

    .statement-line {
      display: block;

      width: 90px;
      height: 5px;

      margin-top: 30px;

      background: var(--hero-red);
    }

    /* INDICADORES INFERIORES */

    .hero-bottom {
      position: absolute;

      left: 40px;
      right: 40px;
      bottom: 24px;

      z-index: 6;

      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;

      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    .scroll-indicator {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .scroll-line {
      display: inline-block;

      height: 1px;
      width: 40px;

      background: currentColor;
    }

    .hero-progress {
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .progress-line {
      width: 48px;
      height: 2px;

      background: #c9cbd0;
    }

    .progress-line.active {
      background: var(--hero-red);
    }

    a:focus-visible {
      outline: 3px solid var(--hero-blue);
      outline-offset: 5px;
    }

    /* ANIMACIONES */

    @keyframes reveal {
      from {
        opacity: 0;
        transform: translateY(25px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes product-float {
      0%,
      100% {
        transform: translateY(0);
      }

      50% {
        transform: translateY(-12px);
      }
    }

    @keyframes yellow-enter {
      from {
        opacity: 0;
        transform: translateY(-80px) rotate(-33deg);
      }

      to {
        opacity: 1;
        transform: translateY(0) rotate(-33deg);
      }
    }

    @keyframes blue-enter {
      from {
        opacity: 0;
        transform: translateY(80px) rotate(-20deg);
      }

      to {
        opacity: 1;
        transform: translateY(0) rotate(-20deg);
      }
    }

    /* DESKTOP */

    @media (min-width: 1101px) {
      :host {
        height: calc(100dvh - var(--header-height, 88px));
        overflow: hidden;
      }

      .hero-shell {
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      .hero {
        height: calc(100% - var(--product-menu-height));
        min-height: 0;
      }

      pop-product-menu {
        height: var(--product-menu-height);
        flex: 0 0 var(--product-menu-height);
      }

      .hero-intro {
        margin-top: -200px;
      }
    }

    /* TABLET */

    @media (max-width: 1100px) {
      .hero-inner {
        width: calc(100% - 48px);

        grid-template-columns: 1fr 1.1fr;
        gap: 0;

        padding: 55px 0 100px;
      }

      .hero-intro {
        grid-column: 1;
        grid-row: 1;
      }

      .hero-product {
        grid-column: 2;
        grid-row: 1 / 3;

        min-height: 530px;
      }

      .hero-statement {
        grid-column: 1;
        grid-row: 2;

        justify-self: start;
      }

      .intro-title {
        font-size: clamp(26px, 3.3vw, 34px);
      }

      .statement-title {
        font-size: clamp(34px, 4.5vw, 52px);
      }

      .product-image,
      .product-video {
        width: 125%;
      }

      .product-callout {
        left: -22%;
        bottom: 9%;
        width: 150px;
      }

      .product-callout-title {
        font-size: 14px;
      }

      .product-callout-detail {
        font-size: 11px;
      }

      .product-callout-line {
        width: 95px;
      }
    }

    /* MOBILE */

    @media (max-width: 700px) {
      .hero {
        min-height: auto;
      }

      .hero-inner {
        width: calc(100% - 40px);

        display: flex;
        flex-direction: column;
        align-items: stretch;

        padding: 48px 0 24px;
      }

      .hero-intro {
        max-width: 470px;
      }

      .eyebrow {
        margin-bottom: 30px;
        font-size: 10px;
      }

      .intro-decoration {
        font-size: 36px;
      }

      .intro-title {
        font-size: clamp(27px, 6.5vw, 36px);
        line-height: 1.17;
      }

      .discover-link {
        margin-top: 24px;
        font-size: 13px;
      }

      .hero-product {
        width: 100%;
        height: auto;
        min-height: 0;
        flex-direction: column;

        margin: 10px 0 35px;
      }

      .product-image,
      .product-video {
        width: min(110%, 440px);
        max-height: 440px;
      }

      .product-callout {
        position: static;
        align-self: flex-start;
        width: min(72vw, 260px);
        margin-top: 10px;
      }

      .product-callout-line {
        display: none;
      }

      .hero-statement {
        align-self: flex-start;
        max-width: 440px;
      }

      .statement-title {
        font-size: clamp(34px, 8.5vw, 52px);
      }

      .statement-line {
        margin-top: 20px;
      }

      .geometry-yellow {
        width: 280px;
        height: 460px;
        top: 24%;
        left: 45%;
      }

      .geometry-blue {
        width: 530px;
        height: 390px;
        bottom: 19%;
        right: -85%;
      }

      .geometry-circle {
        width: 460px;
        top: 47%;
      }

      .geometry-star-one {
        top: 1%;
        right: 2%;
      }

      .geometry-star-two {
        bottom: 12%;
        left: 50%;
      }

      .hero-bottom {
        position: static;
        margin-top: 12px;
        padding: 0 20px 25px;
      }
    }

    @media (max-width: 390px) {
      .hero-product {
        height: 370px;
      }

      .product-image {
        max-height: 350px;
      }

      .product-callout {
        width: min(76vw, 230px);
        margin-top: 8px;
      }

      .product-callout-title {
        font-size: 12px;
      }

      .product-callout-detail {
        font-size: 10px;
      }

      .product-callout-line {
        width: 60px;
      }

      .hero-progress {
        display: none;
      }
    }

    /* MOVIMIENTO REDUCIDO */

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
      }

      .product-image {
        opacity: 1;
        transform: none;
      }

      .product-video {
        display: none;
      }
    }
  `;

  renderProductMedia(product) {
    return html`
      ${keyed(
        product.id,
        html`
          <img
            class="product-image ${this.imageLoaded ? 'loaded' : ''}"
            src=${product.image}
            alt=${product.title}
            width="680"
            height="680"
            fetchpriority="high"
            @load=${this.handleImageLoad}
          />
        `
      )}
    `;
  }

  renderProductCallout(product) {
    const details = product.details ?? [];

    return html`
      <div class="product-callout">
        <strong class="product-callout-title">
          ${product.title}
        </strong>

        <span class="product-callout-detail">
          ${details.map(
            (detail, index) => html`
              ${index > 0 ? html`<br />+ ` : ''}
              ${detail}
            `
          )}
        </span>

        <svg
          class="product-callout-line"
          viewBox="0 0 190 58"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 1 H76 L187 54"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"
            vector-effect="non-scaling-stroke"
          />

          <circle
            cx="187"
            cy="54"
            r="4"
            fill="var(--hero-white)"
            stroke="currentColor"
            stroke-width="1.4"
          />
        </svg>
      </div>
    `;
  }

  render() {
    const product = this.selectedProduct;

    const selectedIndex = products.findIndex(
      (item) => item.id === this.selectedId
    );

    return html`
      <div class="hero-shell">
        <section
          class="hero"
          id="inicio"
          aria-labelledby="hero-title"
        >
        <!-- FIGURAS GEOMÉTRICAS -->

        <div class="geometry" aria-hidden="true">
          <div class="geometry-yellow"></div>
          <div class="geometry-blue"></div>
          <div class="geometry-circle"></div>
          <span class="geometry-star geometry-star-one" aria-hidden="true"></span>
          <span class="geometry-star geometry-star-two" aria-hidden="true"></span>
        </div>

        <div class="hero-inner">
          <!-- TEXTO IZQUIERDO -->

          <div class="hero-intro">
            <span class="eyebrow">
              Material POP & <br />
              Retail Solutions
            </span>

            <br />

            <span
              class="intro-decoration"
              aria-hidden="true"
            >
              ///
            </span>

            <span
              class="intro-decoration"
              aria-hidden="true"
            >
              ///
            </span>

            <h1
              class="intro-title"
              id="hero-title"
            >
              Exhibición, visibilidad
              y conexión real en
              el punto de venta.
            </h1>

            <a
              class="discover-link"
              href="#capacidades"
              @click=${this.handleDiscoverNavigation}
            >
              <span
                class="discover-icon"
                aria-hidden="true"
              >
                ↗
              </span>

              Conoce nuestro proceso de trabajo
            </a>
          </div>

          <!-- PRODUCTO CENTRAL -->

          <div class="hero-product">
            ${this.renderProductMedia(product)}
            ${this.renderProductCallout(product)}
          </div>

          <!-- TEXTO DERECHO -->

          <div class="hero-statement">
            <h2 class="statement-title">
              Diseñamos<br />
              lo que tu marca<br />
              necesita para
              <span>destacar</span>
            </h2>

            <span
              class="statement-line"
              aria-hidden="true"
            ></span>
          </div>
        </div>

        <!-- INDICADORES INFERIORES -->

        <div class="hero-bottom" aria-hidden="true">
          <div class="scroll-indicator">
            <span>Scroll para explorar</span>
            <span class="scroll-line"></span>
          </div>

          <div class="hero-progress">
            <span>
              ${String(selectedIndex + 1).padStart(2, '0')}
              /
              ${String(products.length).padStart(2, '0')}
            </span>

            ${products.map(
              (item) => html`
                <span
                  class="progress-line ${item.id === this.selectedId
                    ? 'active'
                    : ''}"
                ></span>
              `
            )}
          </div>
        </div>
        </section>

        <!-- MENÚ INTERACTIVO -->

        <pop-product-menu
          id="soluciones"
          .products=${products}
          .selected=${this.selectedId}
          @product-change=${this.onProductChange}
        ></pop-product-menu>
      </div>
    `;
  }
}

customElements.define('pop-hero', PopHero);
