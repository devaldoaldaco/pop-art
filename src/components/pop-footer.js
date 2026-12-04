
import { LitElement, html, css } from 'lit';

const NAVIGATION = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Retail Experience', href: '#experiencia' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Proceso', href: '#capacidades' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Cotizaciones', href: '#contacto' },
];

export class PopFooter extends LitElement {
  static properties = {
    visible: { state: true },
    year: { state: true },
  };

  constructor() {
    super();

    this.visible = false;
    this.year = new Date().getFullYear();

    this.observer = null;
    this.motionQuery = null;
    this.motionHandler = null;

    this.handleNavigation = this.handleNavigation.bind(this);
  }

  static styles = css`
    :host {
      display: block;

      --black: #171b25;
      --yellow: #ffcf00;
      --red: #e73535;
      --blue: #0758c9;
      --white: #ffffff;

      background: var(--black);
      color: var(--white);
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    a:focus-visible,
    button:focus-visible {
      outline: 3px solid var(--yellow);
      outline-offset: 5px;
    }

    button {
      font: inherit;
      cursor: pointer;
    }

    .footer {
      position: relative;
      overflow: hidden;
      isolation: isolate;

      padding: clamp(75px, 8vw, 125px) 0 25px;

      background:
        radial-gradient(
          ellipse at 90% 5%,
          rgba(7, 88, 201, 0.15),
          transparent 45%
        ),
        var(--black);
    }

    .container {
      position: relative;
      z-index: 2;

      width: min(calc(100% - 80px), 1600px);
      margin-inline: auto;
    }

    /* =========================
       ELEMENTOS DECORATIVOS
    ========================= */

    .decoration {
      position: absolute;
      pointer-events: none;
      z-index: 0;
    }

    .decoration-yellow {
      width: 350px;
      height: 350px;

      right: -240px;
      top: -180px;

      background: var(--yellow);
      transform: rotate(-25deg);
    }

    .decoration-blue {
      width: 550px;
      height: 550px;

      left: -420px;
      bottom: -380px;

      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 50%;
    }

    .decoration-cross {
      right: 6%;
      top: 36%;

      width: 55px;
      height: 55px;
    }

    .decoration-cross::before,
    .decoration-cross::after {
      content: '';
      position: absolute;
      background: rgba(255,255,255,0.35);
    }

    .decoration-cross::before {
      width: 1px;
      height: 100%;
      left: 50%;
    }

    .decoration-cross::after {
      height: 1px;
      width: 100%;
      top: 50%;
    }

    /* =========================
       IDENTIFICADOR
    ========================= */

    .section-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;

      margin-bottom: 65px;
    }

    .section-index {
      display: inline-flex;
      align-items: center;
      gap: 12px;

      color: var(--yellow);

      font-size: 12px;
      font-weight: 900;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    .section-index::before {
      content: '+';

      color: var(--red);
      font-size: 28px;
      letter-spacing: -0.15em;
    }

    .section-meta {
      color: #b7bfcc;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    /* =========================
       TITULAR PRINCIPAL
    ========================= */

    .hero {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      align-items: end;
      gap: clamp(35px, 6vw, 100px);

      margin-bottom: 55px;
    }

    .hero-title {
      margin: 0;

      font-size: clamp(55px, 7vw, 120px);
      font-weight: 950;
      line-height: 0.93;
      letter-spacing: -0.075em;
      text-transform: uppercase;
    }

    .hero-title span {
      display: block;
    }

    .hero-title .highlight {
      color: var(--yellow);
      font-style: italic;
    }

    .hero-description {
      max-width: 420px;
      margin: 0 0 10px;

      padding-left: 25px;
      border-left: 4px solid var(--red);

      color: #c4cbd6;
      font-size: clamp(15px, 1.4vw, 19px);
      line-height: 1.65;
    }

    /* =========================
       CTA
    ========================= */

    .cta-row {
      display: flex;
      justify-content: flex-start;
      margin-bottom: 100px;
    }

    .cta {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      gap: 50px;

      min-height: 68px;
      padding: 20px 30px;

      border-radius: 999px;

      background: var(--yellow);
      color: var(--black);

      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;

      transition:
        transform 300ms ease,
        background 300ms ease,
        box-shadow 300ms ease;
    }

    .cta:hover {
      background: white;
      transform: translateY(-4px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.2);
    }

    .cta-arrow {
      display: grid;
      place-items: center;

      width: 36px;
      height: 36px;

      border: 1px solid currentColor;
      border-radius: 50%;

      font-size: 22px;
      font-weight: 400;
      line-height: 1;

      transition:
        color 250ms ease,
        background 250ms ease,
        transform 250ms ease;
    }

    .cta:hover .cta-arrow {
      color: white;
      background: var(--black);
      transform: rotate(45deg);
    }

    /* =========================
       NAVEGACIÓN
    ========================= */

    .footer-links {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr 1fr;
      gap: 70px;

      padding: 45px 0 65px;

      border-top: 1px solid rgba(255,255,255,0.17);
    }

    .footer-column-title {
      display: block;
      margin-bottom: 25px;

      color: var(--yellow);

      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    .footer-nav {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 15px 30px;
    }

    .footer-nav a,
    .footer-contact a {
      display: inline-flex;
      align-items: center;
      gap: 8px;

      width: fit-content;

      color: #d6dbe3;
      font-size: 14px;
      font-weight: 600;

      transition:
        color 200ms ease,
        transform 200ms ease;
    }

    .footer-nav a:hover,
    .footer-contact a:hover {
      color: var(--yellow);
      transform: translateX(4px);
    }

    .footer-contact {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 15px;
    }

    .footer-description {
      max-width: 310px;
      margin: 0;

      color: #b8c0cc;
      font-size: 14px;
      line-height: 1.7;
    }

    /* =========================
       LOGOTIPO MONUMENTAL
    ========================= */

    .brand-area {
      position: relative;
      overflow: hidden;

      padding: 20px 0 35px;

      border-top: 1px solid rgba(255,255,255,0.17);
    }

    .brand-word {
      display: flex;
      justify-content: center;
      align-items: baseline;

      width: 100%;
      margin: 0;

      font-size: clamp(90px, 21.5vw, 390px);
      font-weight: 950;
      font-style: italic;
      line-height: 0.9;
      letter-spacing: -0.105em;
      white-space: nowrap;

      transform: translateY(100px);
      opacity: 0;

      transition:
        transform 1200ms cubic-bezier(.2,.8,.2,1),
        opacity 1000ms ease;
    }

    .visible .brand-word {
      transform: translateY(0);
      opacity: 1;
    }

    .brand-pop {
      color: white;
    }

    .brand-art {
      color: var(--red);
    }

    .brand-tagline {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;

      margin-top: 20px;

      color: #b7bfcc;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    /* =========================
       COPYRIGHT
    ========================= */

    .footer-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 25px;

      padding: 25px 0 10px;

      border-top: 1px solid rgba(255,255,255,0.17);
    }

    .copyright,
    .footer-signature {
      margin: 0;

      color: #aeb6c3;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    /* =========================
       BOTÓN VOLVER ARRIBA
    ========================= */

    .back-top {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;

      padding: 10px 0;

      border: none;
      background: transparent;
      color: white;

      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.1em;
      text-transform: uppercase;

      transition: color 200ms ease;
    }

    .back-top:hover {
      color: var(--yellow);
    }

    .back-top-arrow {
      display: grid;
      place-items: center;

      width: 32px;
      height: 32px;

      border: 1px solid currentColor;
      border-radius: 50%;

      font-size: 18px;
    }

    /* =========================
       ANIMACIONES
    ========================= */

    .reveal {
      opacity: 0;
      transform: translateY(35px);

      transition:
        opacity 850ms ease,
        transform 850ms cubic-bezier(.2,.8,.2,1);
    }

    .visible .reveal {
      opacity: 1;
      transform: translateY(0);
    }

    .visible .hero-description {
      transition-delay: 120ms;
    }

    .visible .cta-row {
      transition-delay: 250ms;
    }

    .visible .footer-links {
      transition-delay: 350ms;
    }

    /* =========================
       TABLET
    ========================= */

    @media (max-width: 1100px) {
      .container {
        width: calc(100% - 48px);
      }

      .hero {
        grid-template-columns: 1fr;
        gap: 35px;
      }

      .hero-description {
        max-width: 650px;
      }

      .footer-links {
        grid-template-columns: 1.2fr 1fr;
        gap: 45px;
      }

      .footer-links > div:last-child {
        grid-column: 1 / -1;
      }

      .brand-word {
        font-size: 21vw;
      }
    }

    /* =========================
       MOBILE
    ========================= */

    @media (max-width: 700px) {
      .container {
        width: calc(100% - 32px);
      }

      .footer {
        padding-top: 70px;
      }

      .section-top {
        margin-bottom: 40px;
      }

      .section-index {
        font-size: 10px;
      }

      .section-meta {
        display: none;
      }

      .hero {
        margin-bottom: 35px;
      }

      .hero-title {
        font-size: clamp(46px, 11vw, 72px);
      }

      .hero-description {
        font-size: 14px;
      }

      .cta-row {
        margin-bottom: 65px;
      }

      .cta {
        width: 100%;
        gap: 15px;
        padding: 16px 20px;
        font-size: 12px;
      }

      .footer-links {
        grid-template-columns: 1fr;
        gap: 45px;
        padding: 40px 0 55px;
      }

      .footer-links > div:last-child {
        grid-column: auto;
      }

      .footer-nav {
        grid-template-columns: repeat(2, 1fr);
      }

      .brand-area {
        padding: 30px 0;
      }

      .brand-word {
        font-size: 20.5vw;
        letter-spacing: -0.1em;
      }

      .brand-tagline {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        font-size: 9px;
      }

      .footer-bottom {
        flex-wrap: wrap;
        align-items: flex-start;
      }

      .copyright,
      .footer-signature {
        font-size: 9px;
      }

      .decoration-yellow {
        width: 220px;
        height: 220px;
        right: -170px;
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

      .reveal,
      .brand-word {
        opacity: 1;
        transform: none;
      }
    }
  `;

  connectedCallback() {
    super.connectedCallback();

    this.motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    this.motionHandler = (event) => {
      if (event.matches) {
        this.visible = true;
        this.observer?.disconnect();
        this.observer = null;
      }
    };

    this.motionQuery.addEventListener?.(
      'change',
      this.motionHandler
    );

    if (this.motionQuery.matches) {
      this.visible = true;
    }
  }

  firstUpdated() {
    if (this.visible) return;

    if (!('IntersectionObserver' in window)) {
      this.visible = true;
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          this.visible = true;
          this.observer?.disconnect();
          this.observer = null;
        }
      },
      {
        threshold: 0.12,
      }
    );

    this.observer.observe(
      this.renderRoot.querySelector('.footer')
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    this.observer?.disconnect();
    this.observer = null;

    this.motionQuery?.removeEventListener?.(
      'change',
      this.motionHandler
    );
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: this.motionQuery?.matches
        ? 'auto'
        : 'smooth',
    });
  }

  resolveNavigationTarget(href) {
    const root = this.getRootNode();

    if (typeof root.querySelector === 'function') {
      const localTarget = root.querySelector(href);
      if (localTarget) return localTarget;
    }

    const globalTarget = document.querySelector(href);
    if (globalTarget) return globalTarget;

    const hosts = [
      'pop-hero',
      'pop-impact',
      'pop-projects',
      'pop-clients',
      'pop-capabilities',
      'pop-about',
      'pop-contact',
    ];

    for (const selector of hosts) {
      const host = document.querySelector(selector);
      const shadowTarget = host?.shadowRoot?.querySelector(href);

      if (shadowTarget) {
        return shadowTarget;
      }
    }

    return null;
  }

  handleNavigation(event, href) {
    if (!href?.startsWith('#')) return;

    event.preventDefault();

    const target = this.resolveNavigationTarget(href);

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
      behavior: this.motionQuery?.matches
        ? 'auto'
        : 'smooth',
    });

    window.history.replaceState(null, '', href);
  }

  render() {
    return html`
      <footer
        class="footer ${this.visible ? 'visible' : ''}"
        id="footer"
      >
        <!-- DECORACIÓN -->

        <div
          class="decoration decoration-yellow"
          aria-hidden="true"
        ></div>

        <div
          class="decoration decoration-blue"
          aria-hidden="true"
        ></div>

        <div
          class="decoration decoration-cross"
          aria-hidden="true"
        ></div>

        <div class="container">

          <!-- IDENTIFICADOR -->

          <div class="section-top">
            <span class="section-index">
              ¿Es el final ? <br> No realmente.
            </span>

            <span class="section-meta">
              Make It POP!
            </span>
          </div>

          <!-- TITULAR -->

          <div class="hero">
            <h2 class="hero-title reveal">
              <span>LAS GRANDES</span>
              <span>IDEAS </span>
              <span class="highlight">
                COMIENZÁN AQUÍ.
              </span>
            </h2>

            <p class="hero-description reveal">
              Diseñamos, producimos y transformamos
              ideas en experiencias que destacan
              en el punto de venta.
            </p>
          </div>

          <!-- CTA -->

          <div class="cta-row reveal">
            <a
              class="cta"
              href="#contacto"
              @click=${(event) =>
                this.handleNavigation(event, '#contacto')}
            >
              <span>
                HAGAMOS ALGO GRANDE
              </span>

              <span
                class="cta-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </div>

          <!-- ENLACES -->

          <div class="footer-links reveal">

            <div>
              <span class="footer-column-title">
                EXPLORA
              </span>

              <nav
                class="footer-nav"
                aria-label="Navegación del pie de página"
              >
                ${NAVIGATION.map(
                  (item) => html`
                    <a
                      href=${item.href}
                      @click=${(event) =>
                        this.handleNavigation(event, item.href)}
                    >
                      ${item.label}
                    </a>
                  `
                )}
              </nav>
            </div>

            <div>
              <span class="footer-column-title">
                CONECTEMOS
              </span>

              <div class="footer-contact">
                <a
                  href="#contacto"
                  @click=${(event) =>
                    this.handleNavigation(event, '#contacto')}
                >
                  Solicitar cotización ↗
                </a>
              </div>
            </div>

            <div>
              <span class="footer-column-title">
                POPART / RETAIL SOLUTIONS
              </span>

              <p class="footer-description">
                Material POP, exhibición y soluciones
                personalizadas para marcas que buscan
                destacar donde importa: el punto de venta.
              </p>
            </div>

          </div>

          <!-- LOGOTIPO GIGANTE -->

          <div class="brand-area">
            <div
              class="brand-word"
              aria-label="POPART"
            >
              <span class="brand-pop">POP</span>
              <span class="brand-art">ART</span>
            </div>

            <div class="brand-tagline">
              <span>
                MATERIAL POP & RETAIL SOLUTIONS
              </span>

              <span>
                DESIGNED TO STAND OUT.
              </span>
            </div>
          </div>

          <!-- COPYRIGHT -->

          <div class="footer-bottom">
            <p class="copyright">
              © ${this.year} POPART.
              TODOS LOS DERECHOS RESERVADOS.
            </p>

            <button
              class="back-top"
              type="button"
              @click=${this.scrollToTop}
            >
              VOLVER ARRIBA

              <span
                class="back-top-arrow"
                aria-hidden="true"
              >
                ↑
              </span>
            </button>

            <p class="footer-signature">
              HECHO PARA DESTACAR.
            </p>
          </div>

        </div>
      </footer>
    `;
  }
}

customElements.define('pop-footer', PopFooter);
