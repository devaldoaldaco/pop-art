
import { LitElement, html, css } from 'lit';
import cocaColaLogo from '../assets/coca-cola.png';
import gamesaLogo from '../assets/gamesa.png';
import danoneLogo from '../assets/danone.png';
import gilletteLogo from '../assets/gillette.png';
import electrolitLogo from '../assets/electrolit.png';
import bimboLogo from '../assets/bimbo.png';
import pepsiLogo from '../assets/pepsi.png';
import nestleLogo from '../assets/nestle.png';
import colgateLogo from '../assets/colgate.png';
import sabritasLogo from '../assets/sabritas.png';

const CLIENTS = [
  {
    name: 'Coca-Cola',
    logo: cocaColaLogo,
  },
  {
    name: 'Gamesa',
    logo: gamesaLogo,
  },
  {
    name: 'Danone',
    logo: danoneLogo,
  },
  {
    name: 'Gillette',
    logo: gilletteLogo,
  },
  {
    name: 'Electrolit',
    logo: electrolitLogo,
  },
  {
    name: 'Bimbo',
    logo: bimboLogo,
  },
  {
    name: 'Pepsi',
    logo: pepsiLogo,
  },
  {
    name: 'Nestle',
    logo: nestleLogo,
  },
  {
    name: 'Colgate',
    logo: colgateLogo,
  },
  {
    name: 'Sabritas',
    logo: sabritasLogo,
  },
];

export class PopClients extends LitElement {
  static properties = {
    failedLogos: { state: true },
  };

  constructor() {
    super();
    this.failedLogos = new Set();
  }

  static styles = css`
    :host {
      display: block;

      --black: #171b25;
      --red: #e73535;
      --blue: #0758c9;
      --yellow: #ffcf00;
      --white: #f8f8f6;

      background: var(--white);
      color: var(--black);
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .clients {
      position: relative;
      overflow: hidden;
      padding: 110px 0 100px;
      border-top: 1px solid #e5e5e5;
    }

    .container {
      width: min(100% - 80px, 1600px);
      margin-inline: auto;
    }

    /* HEADER */

    .section-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      margin-bottom: 38px;
    }

    .section-index {
      display: inline-flex;
      align-items: flex-start;
      gap: 12px;

      font-size: 14px;
      font-weight: 900;
      letter-spacing: 0.2em;
      line-height: 1.5;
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
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    /* TITLE */

    .heading {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      align-items: end;
      gap: 60px;
      margin-bottom: 35px;
    }

    .heading-title {
      margin: 0;
      max-width: 950px;

      font-size: clamp(38px, 5vw, 76px);
      font-weight: 900;
      line-height: 0.98;
      letter-spacing: -0.065em;
      text-transform: uppercase;
    }

    .heading-title span {
      display: block;
      color: var(--red);
      font-style: italic;
    }

    .heading-description {
      margin: 0;
      max-width: 430px;
      padding-left: 24px;
      border-left: 2px solid var(--black);

      font-size: 17px;
      line-height: 1.65;
      color: #555b65;
    }

    /* MARQUEE */

    .marquee {
      position: relative;
      width: 100%;
      overflow: hidden;
      border-top: 1px solid #dedede;
      border-bottom: 1px solid #dedede;
      background: #fff;
    }

    .marquee::before,
    .marquee::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 100px;
      z-index: 2;
      pointer-events: none;
    }

    .marquee::before {
      left: 0;
      background: linear-gradient(
        90deg,
        #fff,
        transparent
      );
    }

    .marquee::after {
      right: 0;
      background: linear-gradient(
        270deg,
        #fff,
        transparent
      );
    }

    .marquee-track {
      display: flex;
      width: max-content;
      animation: marquee-scroll 36s linear infinite;
      will-change: transform;
    }

    .marquee:hover .marquee-track,
    .marquee:focus-within .marquee-track {
      animation-play-state: paused;
    }

    .marquee-group {
      display: flex;
      align-items: center;
      flex: 0 0 auto;
    }

    .client {
      position: relative;

      display: flex;
      align-items: center;
      justify-content: center;

      width: 250px;
      height: 190px;
      padding: 35px;

      border-right: 1px solid #ececec;
    }

    .client-logo {
      display: block;
      width: 100%;
      max-width: 175px;
      max-height: 75px;
      object-fit: contain;

      filter: grayscale(1);
      opacity: 0.7;

      transition:
        filter 350ms ease,
        opacity 350ms ease,
        transform 350ms ease;
    }

    .client:hover .client-logo {
      filter: grayscale(0);
      opacity: 1;
      transform: scale(1.08);
    }

    .client-name {
      font-size: 27px;
      font-weight: 900;
      letter-spacing: -0.06em;
      text-align: center;
      color: var(--black);
    }

    @keyframes marquee-scroll {
      from {
        transform: translateX(0);
      }

      to {
        transform: translateX(-50%);
      }
    }

    /* BOTTOM */

    .section-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 30px;

      margin-top: 45px;
    }

    .bottom-label {
      display: inline-flex;
      align-items: center;
      gap: 12px;

      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    .bottom-label::before {
      content: '';
      width: 35px;
      height: 3px;
      background: var(--red);
    }

    .bottom-decoration {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .bottom-decoration span {
      width: 35px;
      height: 4px;
      background: #d5d5d5;
    }

    .bottom-decoration span:first-child {
      background: var(--red);
    }

    /* TABLET */

    @media (max-width: 1100px) {
      .container {
        width: calc(100% - 48px);
      }

      .clients {
        padding: 80px 0;
      }

      .heading {
        grid-template-columns: 1fr;
        gap: 25px;
      }

      .heading-description {
        max-width: 600px;
      }

      .client {
        width: 210px;
        height: 160px;
      }
    }

    /* MOBILE */

    @media (max-width: 700px) {
      .container {
        width: calc(100% - 32px);
      }

      .clients {
        padding: 65px 0;
      }

      .section-top {
        margin-bottom: 35px;
      }

      .section-index {
        font-size: 10px;
      }

      .section-index::before {
        font-size: 28px;
      }

      .section-meta {
        font-size: 9px;
      }

      .heading {
        margin-bottom: 35px;
      }

      .heading-title {
        font-size: clamp(36px, 9vw, 55px);
      }

      .heading-description {
        font-size: 14px;
      }

      .client {
        width: 170px;
        height: 135px;
        padding: 25px;
      }

      .client-logo {
        max-width: 125px;
        max-height: 55px;
      }

      .client-name {
        font-size: 22px;
      }

      .marquee::before,
      .marquee::after {
        width: 35px;
      }

      .marquee-track {
        animation-duration: 28s;
      }

      .section-bottom {
        margin-top: 30px;
      }

      .bottom-label {
        font-size: 9px;
      }

      .bottom-decoration span {
        width: 18px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .marquee-track {
        animation: none;
      }

      .marquee {
        overflow-x: auto;
      }

      .marquee-group[aria-hidden="true"] {
        display: none;
      }

      *,
      *::before,
      *::after {
        transition: none !important;
      }
    }
  `;

  handleLogoError(name) {
    this.failedLogos = new Set([
      ...this.failedLogos,
      name,
    ]);
  }

  renderClient(client) {
    return html`
      <div class="client">
        ${this.failedLogos.has(client.name)
          ? html`
              <span class="client-name">
                ${client.name}
              </span>
            `
          : html`
              <img
                class="client-logo"
                src=${client.logo}
                alt=${client.name}
                loading="lazy"
                decoding="async"
                @error=${() =>
                  this.handleLogoError(client.name)}
              />
            `}
      </div>
    `;
  }

  render() {
    return html`
      <section
        class="clients"
        id="clientes"
        aria-labelledby="clients-title"
      >
        <div class="container">
          <div class="section-top">
            <span class="section-index">
              Nuestros <br />  clientes
            </span>

            <span class="section-meta">
              Brands / POPART
            </span>
          </div>

          <div class="heading">
            <h2
              class="heading-title"
              id="clients-title"
            >
              Grandes marcas.
              <span>Grandes ideas.</span>
            </h2>

            <p class="heading-description">
              Colaboramos en soluciones de material POP
              que combinan creatividad, funcionalidad
              y producción para el punto de venta.
            </p>
          </div>
        </div>

        <div
          class="marquee"
          role="region"
          aria-label="Marcas clientes de POPART"
        >
          <div class="marquee-track">
            <div class="marquee-group">
              ${CLIENTS.map(
                (client) => this.renderClient(client)
              )}
            </div>

            <div
              class="marquee-group"
              aria-hidden="true"
              inert
            >
              ${CLIENTS.map(
                (client) => this.renderClient(client)
              )}
            </div>
          </div>
        </div>

        <div class="container">
          <div class="section-bottom">
            <span class="bottom-label">
              Relaciones que generan valor
            </span>

            <div
              class="bottom-decoration"
              aria-hidden="true"
            >
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('pop-clients', PopClients);
