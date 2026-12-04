
import { LitElement, html, css } from 'lit';

export class PopProductMenu extends LitElement {
  static properties = {
    products: { attribute: false },
    selected: { type: String },
  };

  constructor() {
    super();
    this.products = [];
    this.selected = 'exhibidores';
  }

  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .menu {
      display: grid;
      grid-template-columns: 230px minmax(0, 1fr);
      min-height: 130px;
      background: #f8f8f6;
      border-top: 1px solid #e2e2e2;
    }

    .menu-heading {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 25px;
      overflow: hidden;
      background: #171b25;
      color: #fff;
      clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%);
    }

    .menu-heading h2 {
      margin: 0;
      font-size: 25px;
      font-weight: 900;
      font-style: italic;
      line-height: 1;
      letter-spacing: -0.05em;
      text-transform: uppercase;
    }

    .menu-items {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      min-width: 0;
    }

    .product {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      min-width: 0;
      padding: 15px 10px;
      border: 0;
      border-right: 1px solid #d7d7d7;
      background: transparent;
      color: #171b25;
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: background 250ms ease;
    }

    .product:last-child {
      border-right: 0;
    }

    .product:hover,
    .product.active {
      background: #eceef2;
    }

    .product::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 3px;
      background: var(--product-color, #e73535);
      transform: scaleX(0);
      transition: transform 300ms ease;
    }

    .product.active::after {
      transform: scaleX(1);
    }

    .product-image {
      width: 75px;
      height: 95px;
      object-fit: contain;
      flex-shrink: 0;
      transition: transform 350ms ease;
    }

    .product:hover .product-image {
      transform: translateY(-5px) scale(1.05);
    }

    .product-name {
      font-size: 13px;
      font-weight: 850;
      line-height: 1.2;
      text-transform: uppercase;
    }

    .arrow {
      font-size: 18px;
      flex-shrink: 0;
      transition: transform 250ms ease;
    }

    .product:hover .arrow {
      transform: translate(3px, -3px);
    }

    button:focus-visible {
      outline: 3px solid #0758c9;
      outline-offset: -4px;
    }

    @media (max-width: 1100px) {
      .menu {
        grid-template-columns: 180px minmax(0, 1fr);
      }

      .menu-heading h2 {
        font-size: 21px;
      }

      .product {
        flex-direction: column;
        gap: 6px;
        text-align: center;
      }

      .product-image {
        height: 75px;
      }

      .arrow {
        display: none;
      }
    }

    @media (max-width: 700px) {
      .menu {
        display: block;
      }

      .menu-heading {
        min-height: 65px;
        justify-content: flex-start;
        padding: 16px 22px;
        clip-path: none;
      }

      .menu-heading h2 {
        font-size: 22px;
      }

      .menu-items {
        display: flex;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scroll-snap-type: x mandatory;
        scrollbar-width: thin;
      }

      .product {
        flex: 0 0 145px;
        min-height: 145px;
        scroll-snap-align: start;
      }

      .product-image {
        width: 70px;
        height: 80px;
      }

      .product-name {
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

  selectProduct(id) {
    this.dispatchEvent(
      new CustomEvent('product-change', {
        detail: { id },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    return html`
      <nav class="menu" aria-label="Seleccionar producto POP">
        <div class="menu-heading">
          <h2>Soluciones<br />POP</h2>
        </div>

        <div class="menu-items">
          ${this.products.map(
            (product) => html`
              <button
                type="button"
                class="product ${this.selected === product.id
                  ? 'active'
                  : ''}"
                style="--product-color: ${product.color}"
                aria-pressed=${String(this.selected === product.id)}
                @click=${() => this.selectProduct(product.id)}
              >
                <img
                  class="product-image"
                  src=${product.image}
                  alt=""
                  loading="lazy"
                />

                <span class="product-name">
                  ${product.name}
                </span>

                <span class="arrow" aria-hidden="true">↗</span>
              </button>
            `
          )}
        </div>
      </nav>
    `;
  }
}

customElements.define('pop-product-menu', PopProductMenu);
