
import { LitElement, html, css } from 'lit';
import { capabilities } from '../config/capabilities.js';

export class PopCapabilities extends LitElement {
  static properties = {
    activeIndex: { state: true },
  };

  constructor() {
    super();

    this.activeIndex = 0;

    this.observer = null;
    this.resizeObserver = null;
    this.reducedMotion = false;

    this.handleScroll = this.handleScroll.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.handleClosingNavigation =
      this.handleClosingNavigation.bind(this);

    this.scrollFrame = null;
  }

  static styles = css`
    :host {
      display: block;

      --black: #171b25;
      --yellow: #ffcf00;
      --blue: #0758c9;
      --red: #e73535;
      --white: #f8f8f6;
      --mobile-header-offset: 96px;

      background: var(--black);
      color: var(--white);
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .capabilities {
      position: relative;
      overflow: clip;
      background: var(--black);
    }

    .container {
      width: min(100% - 80px, 1600px);
      margin-inline: auto;
    }

    /* =========================
       ENCABEZADO
    ========================= */

    .section-heading {
      padding-top: 110px;
      padding-bottom: 75px;
    }

    .section-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      margin-bottom: 55px;
    }

    .section-index {
      display: flex;
      align-items: center;
      gap: 12px;

      color: var(--yellow);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    .section-index::before {
      content: '+';
      color: var(--red);
      font-size: 34px;
      font-weight: 300;
      line-height: 1;
    }

    .section-meta {
      color: #aeb4c0;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .heading-grid {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      align-items: end;
      gap: 70px;
    }

    .heading-title {
      max-width: 1000px;
      margin: 0;

      font-size: clamp(52px, 7vw, 116px);
      font-weight: 900;
      line-height: 0.92;
      letter-spacing: -0.075em;
      text-transform: uppercase;
    }

    .heading-title span {
      display: block;
      color: var(--yellow);
      font-style: italic;
    }

    .heading-description {
      max-width: 360px;
      margin: 0 0 10px;
      padding-left: 22px;
      border-left: 3px solid var(--red);

      color: #c2c7d0;
      font-size: 16px;
      line-height: 1.65;
    }

    /* =========================
       EXPERIENCIA STICKY
    ========================= */

    .experience {
      position: relative;
      display: grid;
      grid-template-columns:
        minmax(0, 1.1fr)
        minmax(0, 0.9fr);

      gap: clamp(35px, 6vw, 100px);
      align-items: start;
    }

    .visual-column {
      position: sticky;
      top: 0;

      height: 100svh;
      min-height: 600px;

      display: grid;
      place-items: center;
      isolation: isolate;
    }

    .visual-stage {
      position: relative;
      width: 100%;
      height: min(78vh, 740px);

      display: grid;
      place-items: center;

      overflow: hidden;
      isolation: isolate;
    }

    .visual-circle {
      position: absolute;
      width: min(85%, 580px);
      aspect-ratio: 1;

      border: 1px solid rgba(255, 255, 255, 0.13);
      border-radius: 50%;
      pointer-events: none;
    }

    .visual-circle::after {
      content: '';
      position: absolute;
      inset: 13%;

      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 50%;
    }

    .visual-accent {
      position: absolute;
      width: 45%;
      height: 75%;
      right: 5%;
      top: 8%;

      background: var(--stage-color);
      transform: skew(-22deg) rotate(-8deg);
      opacity: 0.85;

      transition:
        background 650ms ease,
        transform 900ms ease;
    }

    /* =========================
       IMÁGENES POR ETAPA
    ========================= */

    .images-container {
      position: absolute;
      inset: 0;
      z-index: 2;

      display: grid;
      place-items: center;

      pointer-events: none;
    }

    .stage-image {
      position: absolute;

      width: min(95%, 650px);
      height: 85%;

      object-fit: contain;
      object-position: center;

      opacity: 0;
      visibility: hidden;

      transform: translateY(28px) scale(0.94);

      filter: drop-shadow(
        0 30px 25px rgba(0, 0, 0, 0.35)
      );

      transition:
        opacity 650ms ease,
        transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1),
        visibility 650ms ease;

      will-change: opacity, transform;
    }

    .stage-image.active {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
    }

    /* Imagen de plano técnico */

    .stage-image[data-stage="diseno"] {
      width: 100%;
      height: 90%;
      filter: none;
    }

    /* Imagen de impresión */

    .stage-image[data-stage="impresion"] {
      width: 100%;
      height: 90%;
    }

    /* Imagen de corte */

    .stage-image[data-stage="corte"] {
      width: 100%;
      height: 90%;
    }

    /* Imagen de armado */

    .stage-image[data-stage="armado"] {
      width: 88%;
      height: 88%;
    }

    /* Imagen de entrega */

    .stage-image[data-stage="entrega"] {
      width: 100%;
      height: 90%;
    }

    /* =========================
       DECORACIÓN
    ========================= */

    .visual-number {
      position: absolute;
      top: 35px;
      left: 20px;
      z-index: 3;

      font-size: clamp(80px, 12vw, 190px);
      font-weight: 900;
      letter-spacing: -0.09em;
      line-height: 1;

      color: rgba(255, 255, 255, 0.06);
      pointer-events: none;
    }

    .visual-caption {
      position: absolute;
      left: 20px;
      bottom: 25px;
      z-index: 4;

      display: flex;
      align-items: center;
      gap: 12px;

      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .visual-caption::before {
      content: '';
      width: 35px;
      height: 3px;
      background: var(--stage-color);
    }

    /* =========================
       ETAPAS SCROLL
    ========================= */

    .steps {
      position: relative;
      padding-bottom: 10vh;
    }

    .step {
      min-height: 100svh;

      display: flex;
      flex-direction: column;
      justify-content: center;

      padding: 70px 0;

      opacity: 0.35;
      transition: opacity 500ms ease;
    }

    .step.active {
      opacity: 1;
    }

    .step-top {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 35px;
    }

    .step-number {
      color: var(--stage-color);

      font-size: 15px;
      font-weight: 900;
      letter-spacing: 0.12em;
    }

    .step-rule {
      width: 65px;
      height: 2px;
      background: var(--stage-color);
    }

    .step-count {
      color: #aeb4c0;
      font-size: 12px;
      font-weight: 800;
    }

    .step-title {
      margin: 0 0 25px;

      font-size: clamp(52px, 5.5vw, 90px);
      font-weight: 900;
      line-height: 0.95;
      letter-spacing: -0.065em;
      text-transform: uppercase;
      overflow-wrap: anywhere;
    }

    .step-subtitle {
      margin: 0 0 22px;

      color: var(--stage-color);
      font-size: clamp(20px, 2vw, 30px);
      font-weight: 800;
      letter-spacing: -0.035em;
    }

    .step-description {
      max-width: 440px;
      margin: 0;

      color: #c2c7d0;
      font-size: 17px;
      line-height: 1.7;
    }

    .step-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 9px;
      margin-top: 35px;
    }

    .step-tag {
      padding: 10px 14px;

      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 999px;

      color: #e5e6ea;
      font-size: 11px;
      font-weight: 700;
    }

    /* =========================
       CIERRE
    ========================= */

    .closing {
      position: relative;
      padding: 95px 0 110px;

      border-top: 1px solid rgba(255, 255, 255, 0.12);
    }

    .closing-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 40px;
    }

    .closing-title {
      max-width: 800px;
      margin: 0;

      font-size: clamp(34px, 4vw, 65px);
      font-weight: 900;
      letter-spacing: -0.06em;
      line-height: 1;
      text-transform: uppercase;
    }

    .closing-title span {
      color: var(--yellow);
    }

    .closing-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 16px;

      padding: 19px 26px;
      border-radius: 999px;

      background: var(--yellow);
      color: var(--black);

      font-size: 13px;
      font-weight: 900;
      text-decoration: none;
      white-space: nowrap;

      transition:
        transform 250ms ease,
        background 250ms ease;
    }

    .closing-link:hover {
      background: white;
      transform: translateY(-3px);
    }

    a:focus-visible {
      outline: 3px solid var(--yellow);
      outline-offset: 5px;
    }

    /* =========================
       TABLET
    ========================= */

    @media (max-width: 1100px) {
      .container {
        width: calc(100% - 48px);
      }

      .heading-grid {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .heading-description {
        max-width: 600px;
      }

      .experience {
        gap: 30px;
      }

      .step-title {
        font-size: clamp(40px, 5vw, 65px);
      }
    }

    /* =========================
       MOBILE
    ========================= */

    @media (max-width: 700px) {
      .container {
        width: calc(100% - 32px);
      }

      .section-heading {
        padding: 65px 0 45px;
      }

      .section-top {
        margin-bottom: 35px;
      }

      .section-index {
        font-size: 10px;
      }

      .section-meta {
        font-size: 9px;
      }

      .heading-title {
        font-size: clamp(45px, 11vw, 70px);
      }

      .heading-description {
        font-size: 14px;
      }

      .experience {
        display: block;
      }

      .visual-column {
        top: var(--mobile-header-offset);
        height: 42svh;
        min-height: 280px;
        z-index: 5;
        background: var(--black);
      }

      .visual-stage {
        height: 100%;
      }

      .stage-image {
        width: 90%;
        height: 85%;
      }

      .stage-image[data-stage="diseno"],
      .stage-image[data-stage="impresion"],
      .stage-image[data-stage="corte"],
      .stage-image[data-stage="entrega"] {
        width: 95%;
        height: 85%;
      }

      .stage-image[data-stage="armado"] {
        width: 75%;
        height: 85%;
      }

      .visual-circle {
        width: 260px;
      }

      .visual-number {
        top: 15px;
        font-size: 85px;
      }

      .visual-caption {
        left: 12px;
        bottom: 12px;
        font-size: 9px;
      }

      .steps {
        padding-bottom: 0;
      }

      .step {
        min-height: 58svh;
        padding: 35px 0 60px;
      }

      .step-title {
        font-size: clamp(44px, 11vw, 64px);
      }

      .step-description {
        font-size: 14px;
      }

      .step-tags {
        margin-top: 22px;
      }

      .step-tag {
        font-size: 10px;
      }

      .closing {
        padding: 65px 0;
      }

      .closing-inner {
        align-items: flex-start;
        flex-direction: column;
      }

      .closing-title {
        font-size: clamp(36px, 9vw, 55px);
      }
    }

    @media (max-width: 600px) {
      :host {
        --mobile-header-offset: 84px;
      }
    }

    /* =========================
       MOVIMIENTO REDUCIDO
    ========================= */

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }

      .step {
        opacity: 1;
      }

      .stage-image {
        transform: none;
      }
    }
  `;

  firstUpdated() {
    this.reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.addEventListener(
      'scroll',
      this.handleScroll,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      this.handleResize,
      { passive: true }
    );

    this.resizeObserver = new ResizeObserver(
      this.handleResize
    );

    this.resizeObserver.observe(this);

    this.handleScroll();
  }

  handleResize() {
    this.handleScroll();
  }

  handleScroll() {
    if (this.scrollFrame !== null) return;

    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = null;
      this.updateFromScroll();
    });
  }

  updateFromScroll() {
    const steps = [
      ...this.renderRoot.querySelectorAll('.step'),
    ];

    if (!steps.length) return;

    const viewportCenter = window.innerHeight * 0.5;

    let nearestIndex = 0;
    let nearestDistance = Infinity;

    steps.forEach((step, index) => {
      const rect = step.getBoundingClientRect();

      const center = rect.top + rect.height / 2;

      const distance = Math.abs(
        center - viewportCenter
      );

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    if (nearestIndex !== this.activeIndex) {
      this.activeIndex = nearestIndex;
    }
  }

  updated(changedProperties) {
    if (changedProperties.has('activeIndex')) {
      this.updateActiveSteps();
    }
  }

  updateActiveSteps() {
    const steps = this.renderRoot.querySelectorAll('.step');

    steps.forEach((step, index) => {
      step.classList.toggle(
        'active',
        this.reducedMotion || index === this.activeIndex
      );
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    window.removeEventListener(
      'scroll',
      this.handleScroll
    );

    window.removeEventListener(
      'resize',
      this.handleResize
    );

    this.resizeObserver?.disconnect();
    this.resizeObserver = null;

    if (this.scrollFrame !== null) {
      cancelAnimationFrame(this.scrollFrame);
      this.scrollFrame = null;
    }
  }

  handleClosingNavigation(event) {
    event.preventDefault();

    const href = '#contacto';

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
        root.querySelector('pop-contact') ||
        root.querySelector(href);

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
      behavior: 'smooth',
    });

    window.history.replaceState(null, '', href);
  }

  renderStep(capability, index) {
    return html`
      <article
        class="step ${index === this.activeIndex ? 'active' : ''}"
        data-index=${index}
        style="--stage-color: ${capability.color}"
        aria-labelledby="capability-${capability.id}"
      >
        <div class="step-top">
          <span class="step-number">
            ${capability.number}
          </span>

          <span class="step-rule"></span>

          <span class="step-count">
            / ${String(capabilities.length).padStart(2, '0')}
          </span>
        </div>

        <h3
          class="step-title"
          id="capability-${capability.id}"
        >
          ${capability.title}
        </h3>

        <p class="step-subtitle">
          ${capability.subtitle}
        </p>

        <p class="step-description">
          ${capability.description}
        </p>

        <div class="step-tags">
          ${capability.tags.map(
            (tag) => html`
              <span class="step-tag">
                ${tag}
              </span>
            `
          )}
        </div>
      </article>
    `;
  }

  render() {
    const active = capabilities[this.activeIndex];

    return html`
      <section
        class="capabilities"
        id="capacidades"
        aria-labelledby="capabilities-title"
      >
        <div class="container">
          <header class="section-heading">
            <div class="section-top">
              <span class="section-index">
                EL <br> PROCESO
              </span>

              <span class="section-meta">
                From Concept To Reality
              </span>
            </div>

            <div class="heading-grid">
              <h2
                class="heading-title"
                id="capabilities-title"
              >
                De la idea
                <span>a la realidad.</span>
              </h2>

              <p class="heading-description">
                Una solución de material POP comienza
                con una idea y evoluciona a través del
                diseño, impresión, corte, armado y entrega.
              </p>
            </div>
          </header>

          <div class="experience">
            <!-- VISUAL STICKY -->

            <div class="visual-column">
              <div
                class="visual-stage"
                style="--stage-color: ${active.color}"
              >
                <div
                  class="visual-circle"
                  aria-hidden="true"
                ></div>

                <div
                  class="visual-accent"
                  aria-hidden="true"
                ></div>

                <span
                  class="visual-number"
                  aria-hidden="true"
                >
                  ${active.number}
                </span>

                <!-- TODAS LAS IMÁGENES PERMANECEN
                     MONTADAS PARA HACER CROSSFADE -->

                <div class="images-container">
                  ${capabilities.map(
                    (capability, index) => html`
                      <img
                        class="stage-image ${index === this.activeIndex
                          ? 'active'
                          : ''}"
                        data-stage=${capability.id}
                        src=${capability.image}
                        alt=${capability.imageAlt}
                        loading=${index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        aria-hidden=${index !== this.activeIndex
                          ? 'true'
                          : 'false'}
                      />
                    `
                  )}
                </div>

                <span class="visual-caption">
                  ${active.title}
                </span>
              </div>
            </div>

            <!-- ETAPAS -->

            <div class="steps">
              ${capabilities.map(
                (capability, index) =>
                  this.renderStep(capability, index)
              )}
            </div>
          </div>
        </div>

        <!-- CIERRE -->

        <div class="closing">
          <div class="container closing-inner">
            <h2 class="closing-title">
              TU PRÓXIMO PROYECTO
              <span>COMIENZA AQUÍ.</span>
            </h2>

            <a
              class="closing-link"
              href="#contacto"
              @click=${this.handleClosingNavigation}
            >
              Hablemos de tu proyecto
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('pop-capabilities', PopCapabilities);
