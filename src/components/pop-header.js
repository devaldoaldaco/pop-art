
import { LitElement, html, css } from 'lit';

export class PopHeader extends LitElement {
  static properties = {
    menuOpen: { state: true },
    scrolled: { state: true },
    activeHref: { state: true },
  };

  constructor() {
    super();

    this.menuOpen = false;
    this.scrolled = false;
    this.activeHref = '#inicio';

    this.navigation = [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Retail Experience', href: '#experiencia' },
      { label: 'Proyectos', href: '#proyectos' },
      { label: 'Clientes', href: '#clientes' },
      { label: 'Proceso', href: '#capacidades' },
    ];

    this.handleScroll = this.handleScroll.bind(this);
    this.handleKeydown = this.handleKeydown.bind(this);
    this.handleHashChange = this.handleHashChange.bind(this);
  }

  connectedCallback() {
    super.connectedCallback();

    window.addEventListener('scroll', this.handleScroll, {
      passive: true,
    });

    window.addEventListener('keydown', this.handleKeydown);
    window.addEventListener('hashchange', this.handleHashChange);

    this.handleScroll();
    this.handleHashChange();
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('keydown', this.handleKeydown);
    window.removeEventListener('hashchange', this.handleHashChange);
  }

  handleScroll() {
    this.scrolled = window.scrollY > 20;
    this.updateActiveFromScroll();
  }

  updateActiveFromScroll() {
    const topOffset = (this.offsetHeight || 88) + 24;

    const sections = this.navigation
      .map((item) => {
        const target = this.resolveNavigationTarget(item.href);

        if (!target) return null;

        return {
          href: item.href,
          top: target.getBoundingClientRect().top,
        };
      })
      .filter(Boolean);

    if (!sections.length) return;

    let nextActive = sections[0].href;

    for (const section of sections) {
      if (section.top <= topOffset) {
        nextActive = section.href;
      }
    }

    if (this.activeHref !== nextActive) {
      this.activeHref = nextActive;
    }
  }

  handleKeydown(event) {
    if (event.key === 'Escape' && this.menuOpen) {
      this.closeMenu();
      this.updateComplete.then(() => {
        this.renderRoot.querySelector('.menu-toggle')?.focus();
      });
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  handleHashChange() {
    const hash = window.location.hash;

    if (
      hash &&
      this.navigation.some((item) => item.href === hash)
    ) {
      this.activeHref = hash;
    }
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
    if (!href?.startsWith('#')) {
      this.closeMenu();
      return;
    }

    if (this.navigation.some((item) => item.href === href)) {
      this.activeHref = href;
    }

    event.preventDefault();
    this.closeMenu();

    const target = this.resolveNavigationTarget(href);

    if (!target) return;

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    window.history.replaceState(null, '', href);
  }

  renderNavigation() {
    return this.navigation.map(
      ({ label, href }) => html`
        <a
          href=${href}
          class=${this.activeHref === href
            ? 'nav-link active'
            : 'nav-link'}
          aria-current=${this.activeHref === href
            ? 'page'
            : 'false'}
          @click=${(event) =>
            this.handleNavigation(event, href)}
        >
          ${label}
        </a>
      `
    );
  }

  static styles = css`
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 1000;
      --header-height: 96px;
      --hero-red: #e73535;
      --header-background: #f8f7f5;
      --header-text: #111827;
      --header-accent: #ed1c24;

      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .header {
      width: 100%;
      background: var(--header-background);
      transition:
        background 250ms ease,
        box-shadow 250ms ease;
    }

    .header.scrolled {
      background: rgba(248, 247, 245, 0.94);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow: 0 4px 24px rgba(17, 24, 39, 0.06);
    }

    .header-inner {
      width: min(100% - 80px, 1600px);
      min-height: var(--header-height);
      margin: 0 auto;

      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 32px;
    }

    .brand {
      display: inline-flex;
      flex-direction: column;
      align-items: flex-start;
      width: fit-content;
      text-decoration: none;
      color: var(--header-text);
    }

    .brand-name {
      font-size: clamp(36px, 3.6vw, 58px);
      font-weight: bold;
      font-style: italic;
      letter-spacing: -0.075em;
      line-height: 1;
    }

    .brand-name span {
      color: var(--header-accent);
    }

    .brand-description {
      margin-top: 6px;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.19em;
      white-space: nowrap;
    }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 12px;

      margin-bottom: 48px;

      font-size: 11px;
      font-weight: 800;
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

    .desktop-nav {
      display: flex;
      align-items: center;
      gap: clamp(18px, 2.3vw, 40px);
    }

    .nav-link {
      position: relative;
      padding: 12px 0;
      color: var(--header-text);
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
      white-space: nowrap;
      transition: color 200ms ease;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 3px;
      height: 2px;
      background: var(--header-accent);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 250ms ease;
    }

    .nav-link:hover::after,
    .nav-link.active::after {
      transform: scaleX(1);
    }

    .header-actions {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 20px;
    }

    .quote-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;

      padding: 15px 24px;
      border-radius: 999px;

      background: #111827;
      color: white;
      text-decoration: none;

      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;

      transition:
        background 200ms ease,
        transform 200ms ease;
    }

    .quote-button:hover {
      background: #ed1c24;
      transform: translateY(-2px);
    }

    .quote-button svg {
      width: 18px;
      height: 18px;
    }

    .menu-toggle {
      display: none;
      align-items: center;
      justify-content: center;

      width: 44px;
      height: 44px;
      padding: 8px;

      background: transparent;
      border: 0;
      border-radius: 8px;
      color: var(--header-text);
      cursor: pointer;
    }

    .menu-toggle svg {
      width: 26px;
      height: 26px;
    }

    .mobile-nav {
      display: none;
    }

    a:focus-visible,
    button:focus-visible {
      outline: 3px solid #1558c0;
      outline-offset: 4px;
    }

    @media (max-width: 1100px) {
      .header-inner {
        width: min(100% - 48px, 1600px);
        grid-template-columns: 1fr auto;
        gap: 16px;
      }

      .desktop-nav {
        display: none;
      }

      .menu-toggle {
        display: inline-flex;
      }

      .mobile-nav {
        display: flex;
        flex-direction: column;
        gap: 4px;

        padding: 12px 24px 24px;
        border-top: 1px solid #e5e5e5;
        background: var(--header-background);
      }

      .mobile-nav .nav-link {
        padding: 14px 8px;
        font-size: 18px;
      }

      .mobile-nav .nav-link::after {
        display: none;
      }
    }

    @media (max-width: 600px) {
      :host {
        --header-height: 84px;
      }

      .header-inner {
        width: calc(100% - 32px);
      }

      .brand-name {
        font-size: 34px;
      }

      .brand-description {
        display: none;
      }

      .header-actions {
        gap: 8px;
      }

      .quote-button {
        padding: 13px 15px;
        font-size: 12px;
        gap: 6px;
      }

      .quote-button svg {
        width: 14px;
        height: 14px;
      }
    }

    @media (max-width: 380px) {
      .brand-name {
        font-size: 28px;
      }

      .quote-button {
        padding: 11px;
        font-size: 11px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        transition: none !important;
      }
    }
  `;

  render() {
    return html`
      <header class="header ${this.scrolled ? 'scrolled' : ''}">
        <div class="header-inner">
          <a
            class="brand"
            href="#inicio"
            aria-label="POPART, ir al inicio"
            @click=${(event) =>
              this.handleNavigation(event, '#inicio')}
          >
            <span class="brand-name">
              POP<span>ART</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Navegación principal">
            ${this.renderNavigation()}
          </nav>

          <div class="header-actions">
            <a
              class="quote-button"
              href="#contacto"
              @click=${(event) =>
                this.handleNavigation(event, '#contacto')}
            >
              Solicitar cotización

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10"></path>
              </svg>
            </a>

            <button
              class="menu-toggle"
              type="button"
              aria-label=${this.menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded=${this.menuOpen ? 'true' : 'false'}
              aria-controls="mobile-navigation"
              @click=${this.toggleMenu}
            >
              ${this.menuOpen
                ? html`
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18M6 6l12 12"></path>
                    </svg>
                  `
                : html`
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      aria-hidden="true"
                    >
                      <path d="M4 7h16M4 12h16M4 17h16"></path>
                    </svg>
                  `}
            </button>
          </div>
        </div>

        ${this.menuOpen
          ? html`
              <nav
                id="mobile-navigation"
                class="mobile-nav"
                aria-label="Navegación móvil"
              >
                ${this.renderNavigation()}
              </nav>
            `
          : ''}
      </header>
    `;
  }
}

customElements.define('pop-header', PopHeader);
