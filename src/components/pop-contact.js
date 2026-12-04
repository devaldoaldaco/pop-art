
import { LitElement, html, css, nothing } from 'lit';

import exhibidor from '../assets/gatorade-exhibidor.png';
import tira from '../assets/tira.png';
import dangler from '../assets/dangler.png';
import display from '../assets/display.png';

const PRODUCTS = [
  {
    id: 'exhibidor',
    name: 'Exhibidores',
    image: exhibidor,
  },
  {
    id: 'tira',
    name: 'Tiras de impulso',
    image: tira,
  },
  {
    id: 'dangler',
    name: 'Danglers',
    image: dangler,
  },
  {
    id: 'display',
    name: 'Displays',
    image: display,
  },
  {
    id: 'otro',
    name: 'Algo diferente',
    image: null,
  },
];

const INITIAL_FORM = {
  products: [],
  quantity: '',
  material: '',
  dimensions: '',
  date: '',
  description: '',
  name: '',
  company: '',
  email: '',
  phone: '',
};

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export class PopContact extends LitElement {
  static properties = {
    step: { state: true },
    formData: { state: true },
    errors: { state: true },
    attachment: { state: true },
    review: { state: true },
  };

  constructor() {
    super();

    this.step = 1;
    this.formData = {
      ...INITIAL_FORM,
      products: [],
    };

    this.errors = {};
    this.attachment = null;
    this.review = false;
  }

  static styles = css`
    :host {
      display: block;

      --white: #f8f8f6;
      --black: #171b25;
      --blue: #0758c9;
      --yellow: #ffcf00;
      --red: #e73535;

      background: var(--white);
      color: var(--black);
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button,
    input,
    textarea,
    select {
      font: inherit;
    }

    button {
      cursor: pointer;
    }

    button:focus-visible,
    input:focus-visible,
    textarea:focus-visible,
    select:focus-visible {
      outline: 3px solid var(--blue);
      outline-offset: 3px;
    }

    /* =========================
       SECCIÓN
    ========================= */

    .contact {
      position: relative;
      overflow: hidden;
      isolation: isolate;

      padding: clamp(75px, 8vw, 125px) 0 110px;

      background: var(--white);
    }

    .container {
      width: min(calc(100% - 80px), 1500px);
      margin-inline: auto;
    }

    /* =========================
       IDENTIFICADOR
    ========================= */

    .section-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 55px;
    }

    .section-index {
      display: inline-flex;
      align-items: center;
      gap: 12px;

      font-size: 12px;
      font-weight: 900;
      letter-spacing: .15em;
      text-transform: uppercase;
    }

    .section-index::before {
      content: '+';
      color: var(--red);
      font-size: 28px;
      letter-spacing: -.15em;
    }

    .section-meta {
      color: #59606a;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: .15em;
      text-transform: uppercase;
    }

    /* =========================
       TITULAR
    ========================= */

    .heading {
      display: grid;
      grid-template-columns: 1.25fr .75fr;
      align-items: end;
      gap: 60px;
      margin-bottom: 65px;
    }

    .heading-title {
      margin: 0;

      font-size: clamp(50px, 7vw, 115px);
      font-weight: 950;
      line-height: .93;
      letter-spacing: -.075em;
      text-transform: uppercase;
    }

    .heading-title span {
      display: block;
    }

    .heading-title .highlight {
      color: var(--blue);
      font-style: italic;
    }

    .heading-description {
      max-width: 400px;
      margin: 0 0 8px;
      padding-left: 24px;

      border-left: 4px solid var(--red);

      color: #59606a;
      font-size: clamp(15px, 1.4vw, 19px);
      line-height: 1.65;
    }

    /* =========================
       COTIZADOR
    ========================= */

    .builder {
      position: relative;
      overflow: hidden;

      background: var(--yellow);
      border-radius: 16px;

      padding: clamp(25px, 4vw, 65px);
    }

    .builder::after {
      content: '';
      position: absolute;

      width: 350px;
      height: 350px;

      right: -190px;
      top: -190px;

      border: 1px solid rgba(23,27,37,.15);
      border-radius: 50%;

      pointer-events: none;
    }

    /* =========================
       PROGRESO
    ========================= */

    .builder-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;

      margin-bottom: 25px;
    }

    .builder-label {
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .13em;
      text-transform: uppercase;
    }

    .builder-step {
      font-size: 13px;
      font-weight: 900;
      letter-spacing: .08em;
    }

    .progress {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;

      margin-bottom: 50px;
    }

    .progress-segment {
      height: 5px;
      background: rgba(23,27,37,.18);
      transition: background .3s ease;
    }

    .progress-segment.active {
      background: var(--black);
    }

    /* =========================
       CONTENIDO DEL PASO
    ========================= */

    .step-content {
      animation: step-enter 450ms ease both;
    }

    @keyframes step-enter {
      from {
        opacity: 0;
        transform: translateY(20px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .step-index {
      display: block;
      margin-bottom: 18px;

      color: var(--blue);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .12em;
      text-transform: uppercase;
    }

    .step-title {
      margin: 0 0 15px;

      font-size: clamp(38px, 4.5vw, 72px);
      font-weight: 950;
      line-height: .98;
      letter-spacing: -.065em;
      text-transform: uppercase;
    }

    .step-description {
      max-width: 620px;
      margin: 0 0 35px;

      color: #424a56;
      font-size: 15px;
      line-height: 1.65;
    }

    /* =========================
       PRODUCTOS
    ========================= */

    .product-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 14px;
    }

    .product-card {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;

      min-width: 0;
      min-height: 270px;

      padding: 20px 15px;

      border: 2px solid transparent;
      border-radius: 10px;

      background: white;
      color: var(--black);

      text-align: center;

      transition:
        transform .3s ease,
        border-color .3s ease,
        box-shadow .3s ease;
    }

    .product-card:hover {
      transform: translateY(-7px);
      box-shadow: 0 15px 35px rgba(23,27,37,.12);
    }

    .product-card.selected {
      border-color: var(--blue);
      box-shadow: 0 15px 35px rgba(7,88,201,.15);
    }

    .product-check {
      position: absolute;
      top: 12px;
      right: 12px;

      display: grid;
      place-items: center;

      width: 25px;
      height: 25px;

      border: 1px solid #c9cdd5;
      border-radius: 50%;

      font-size: 13px;
      font-weight: 900;
    }

    .selected .product-check {
      background: var(--blue);
      border-color: var(--blue);
      color: white;
    }

    .product-image-wrap {
      display: grid;
      place-items: center;

      width: 100%;
      height: 180px;

      margin-bottom: 15px;
    }

    .product-image {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;

      transition: transform .4s ease;
    }

    .product-card:hover .product-image {
      transform: scale(1.07);
    }

    .product-placeholder {
      display: grid;
      place-items: center;

      width: 100px;
      height: 100px;

      border: 3px dashed var(--blue);
      border-radius: 50%;

      color: var(--blue);
      font-size: 65px;
      font-weight: 900;
    }

    .product-name {
      font-size: 13px;
      font-weight: 900;
      line-height: 1.2;
      text-transform: uppercase;
    }

    /* =========================
       CAMPOS
    ========================= */

    .fields {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 9px;
      min-width: 0;
    }

    .field.full {
      grid-column: 1 / -1;
    }

    .field label {
      font-size: 11px;
      font-weight: 900;
      letter-spacing: .08em;
      text-transform: uppercase;
    }

    .field input,
    .field textarea,
    .field select {
      display: block;
      width: 100%;
      min-height: 55px;

      padding: 15px 17px;

      border: 2px solid transparent;
      border-radius: 8px;

      background: white;
      color: var(--black);
      font-size: 14px;
    }

    .field textarea {
      min-height: 135px;
      resize: vertical;
    }

    .field input.invalid,
    .field textarea.invalid {
      border-color: var(--red);
    }

    .field input:focus,
    .field textarea:focus,
    .field select:focus {
      border-color: var(--blue);
    }

    .field-hint {
      color: #59606a;
      font-size: 11px;
      line-height: 1.5;
    }

    .error {
      margin: 4px 0 0;
      color: #9c1c28;
      font-size: 12px;
      font-weight: 800;
    }

    /* =========================
       ARCHIVO
    ========================= */

    .upload {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;

      min-height: 180px;
      padding: 25px;

      border: 2px dashed rgba(23,27,37,.4);
      border-radius: 10px;

      text-align: center;
    }

    .upload-icon {
      font-size: 38px;
      font-weight: 900;
    }

    .upload-title {
      font-size: 14px;
      font-weight: 900;
    }

    .upload input {
      max-width: 320px;
      min-height: auto;
      padding: 10px;
      background: white;
    }

    /* =========================
       NAVEGACIÓN
    ========================= */

    .actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;

      margin-top: 55px;
      padding-top: 25px;

      border-top: 1px solid rgba(23,27,37,.2);
    }

    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;

      min-height: 55px;
      padding: 16px 28px;

      border: none;
      border-radius: 999px;

      font-size: 12px;
      font-weight: 900;
      letter-spacing: .04em;
      text-transform: uppercase;

      transition:
        transform .25s ease,
        background .25s ease;
    }

    .button:hover:not(:disabled) {
      transform: translateY(-3px);
    }

    .button-primary {
      background: var(--black);
      color: white;
    }

    .button-primary:hover:not(:disabled) {
      background: var(--blue);
    }

    .button-secondary {
      background: rgba(255,255,255,.6);
      color: var(--black);
    }

    .button:disabled {
      opacity: .45;
      cursor: not-allowed;
    }

    /* =========================
       REVISIÓN
    ========================= */

    .review {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      margin-top: 30px;
    }

    .review-item {
      padding: 18px;
      border-radius: 8px;
      background: rgba(255,255,255,.75);
    }

    .review-item dt {
      margin-bottom: 7px;
      color: #59606a;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
    }

    .review-item dd {
      margin: 0;
      font-size: 14px;
      line-height: 1.6;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    .review-notice {
      margin-top: 25px;
      padding: 20px;
      border-left: 4px solid var(--blue);
      background: white;
      font-size: 13px;
      line-height: 1.6;
    }

    /* =========================
       FOOTER
    ========================= */

    .section-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-top: 45px;
    }

    .bottom-text {
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .12em;
      text-transform: uppercase;
    }

    .bottom-colors {
      display: flex;
      gap: 8px;
    }

    .bottom-colors span {
      width: 32px;
      height: 5px;
    }

    .bottom-colors span:nth-child(1) {
      background: var(--red);
    }

    .bottom-colors span:nth-child(2) {
      background: var(--blue);
    }

    .bottom-colors span:nth-child(3) {
      background: var(--yellow);
    }

    /* =========================
       TABLET
    ========================= */

    @media (max-width: 1100px) {
      .container {
        width: calc(100% - 48px);
      }

      .product-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .heading {
        grid-template-columns: 1fr;
        gap: 25px;
      }
    }

    /* =========================
       MOBILE
    ========================= */

    @media (max-width: 700px) {
      .container {
        width: calc(100% - 32px);
      }

      .contact {
        padding: 65px 0 75px;
      }

      .section-top {
        margin-bottom: 35px;
      }

      .section-meta {
        display: none;
      }

      .heading {
        margin-bottom: 40px;
      }

      .heading-title {
        font-size: clamp(43px, 10vw, 65px);
      }

      .heading-description {
        font-size: 14px;
      }

      .builder {
        padding: 25px 18px;
      }

      .product-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .product-card {
        min-height: 210px;
        padding: 15px 10px;
      }

      .product-image-wrap {
        height: 125px;
      }

      .product-name {
        font-size: 11px;
      }

      .product-placeholder {
        width: 70px;
        height: 70px;
        font-size: 45px;
      }

      .fields,
      .review {
        grid-template-columns: 1fr;
      }

      .field.full {
        grid-column: auto;
      }

      .step-title {
        font-size: clamp(32px, 8vw, 50px);
      }

      .actions {
        flex-wrap: wrap;
      }

      .button {
        flex: 1;
        padding: 15px;
      }

      .bottom-text {
        font-size: 10px;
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

  updateField(field, value) {
    this.formData = {
      ...this.formData,
      [field]: value,
    };

    if (this.errors[field]) {
      const errors = { ...this.errors };
      delete errors[field];
      this.errors = errors;
    }

    this.review = false;
  }

  toggleProduct(id) {
    const selected = this.formData.products.includes(id);

    const products = selected
      ? this.formData.products.filter(item => item !== id)
      : [...this.formData.products, id];

    this.updateField('products', products);
  }

  handleFile(event) {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      this.attachment = null;
      return;
    }

    const allowedTypes = [
      'image/png',
      'image/jpeg',
      'image/webp',
      'application/pdf',
    ];

    const allowedExtensions = /\.(png|jpe?g|webp|pdf)$/i;

    if (
      !allowedTypes.includes(file.type) ||
      !allowedExtensions.test(file.name) ||
      file.size > MAX_FILE_SIZE
    ) {
      this.errors = {
        ...this.errors,
        attachment:
          'Selecciona un archivo PNG, JPG, WebP o PDF de máximo 10 MB.',
      };

      event.target.value = '';
      this.attachment = null;
      return;
    }

    this.attachment = file;

    const errors = { ...this.errors };
    delete errors.attachment;
    this.errors = errors;
  }

  validateStep(step = this.step) {
    const errors = {};
    const data = this.formData;

    if (step === 1 && !data.products.length) {
      errors.products = 'Selecciona al menos un producto.';
    }

    if (step === 2) {
      if (
        !data.quantity ||
        !Number.isInteger(Number(data.quantity)) ||
        Number(data.quantity) < 1
      ) {
        errors.quantity = 'Introduce una cantidad válida.';
      }

      if (!data.description.trim()) {
        errors.description = 'Describe brevemente tu proyecto.';
      }

      if (data.date) {
        const today = new Date();

        const localToday = [
          today.getFullYear(),
          String(today.getMonth() + 1).padStart(2, '0'),
          String(today.getDate()).padStart(2, '0'),
        ].join('-');

        if (data.date < localToday) {
          errors.date = 'Selecciona una fecha actual o futura.';
        }
      }

      if (this.errors.attachment) {
        errors.attachment = this.errors.attachment;
      }
    }

    if (step === 3) {
      if (!data.name.trim()) {
        errors.name = 'Introduce tu nombre.';
      }

      if (!data.company.trim()) {
        errors.company = 'Introduce tu empresa.';
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
        errors.email = 'Introduce un correo válido.';
      }

      if (!/^[+()\d\s.-]{7,25}$/.test(data.phone.trim())) {
        errors.phone = 'Introduce un teléfono válido.';
      }
    }

    this.errors = errors;

    if (Object.keys(errors).length) {
      this.updateComplete.then(() => {
        this.renderRoot
          .querySelector('[aria-invalid="true"]')
          ?.focus();
      });
    }

    return Object.keys(errors).length === 0;
  }

  focusStep() {
    this.updateComplete.then(() => {
      this.renderRoot
        .querySelector('.step-title')
        ?.focus();
    });
  }

  nextStep() {
    if (!this.validateStep()) return;

    if (this.step < 3) {
      this.step += 1;
    } else {
      this.review = true;
    }

    this.focusStep();
  }

  previousStep() {
    if (this.review) {
      this.review = false;
    } else if (this.step > 1) {
      this.step -= 1;
    }

    this.errors = {};
    this.focusStep();
  }

  fieldError(name) {
    return this.errors[name]
      ? html`
          <p class="error" role="alert">
            ${this.errors[name]}
          </p>
        `
      : nothing;
  }

  renderStepOne() {
    return html`
      <div class="step-content">
        <span class="step-index">
          01 / EMPECEMOS POR LO ESENCIAL
        </span>

        <h3 class="step-title" tabindex="-1">
          ¿QUÉ VAMOS A CREAR?
        </h3>

        <p class="step-description">
          Selecciona uno o varios productos.
          Si tienes una idea diferente, también
          podemos desarrollarla.
        </p>

        <div class="product-grid">
          ${PRODUCTS.map(product => {
            const selected =
              this.formData.products.includes(product.id);

            return html`
              <button
                type="button"
                class="product-card ${selected ? 'selected' : ''}"
                aria-pressed=${String(selected)}
                @click=${() => this.toggleProduct(product.id)}
              >
                <span
                  class="product-check"
                  aria-hidden="true"
                >
                  ${selected ? '✓' : ''}
                </span>

                <span class="product-image-wrap">
                  ${product.image
                    ? html`
                        <img
                          class="product-image"
                          src=${product.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          draggable="false"
                        />
                      `
                    : html`
                        <span
                          class="product-placeholder"
                          aria-hidden="true"
                        >
                          +
                        </span>
                      `}
                </span>

                <span class="product-name">
                  ${product.name}
                </span>
              </button>
            `;
          })}
        </div>

        ${this.errors.products
          ? html`
              <p class="error" role="alert">
                ${this.errors.products}
              </p>
            `
          : nothing}
      </div>
    `;
  }

  renderStepTwo() {
    return html`
      <div class="step-content">
        <span class="step-index">
          02 / DALE FORMA A TU IDEA
        </span>

        <h3 class="step-title" tabindex="-1">
          CUÉNTANOS LOS DETALLES.
        </h3>

        <p class="step-description">
          No necesitas tener todo definido.
          Comparte lo que ya sabes y nosotros
          te ayudaremos con el resto.
        </p>

        <div class="fields">
          <div class="field">
            <label for="quantity">
              Cantidad aproximada *
            </label>

            <input
              id="quantity"
              type="number"
              min="1"
              step="1"
              placeholder="Ej. 500"
              .value=${this.formData.quantity}
              aria-invalid=${String(!!this.errors.quantity)}
              @input=${e =>
                this.updateField('quantity', e.target.value)}
            />

            ${this.fieldError('quantity')}
          </div>

          <div class="field">
            <label for="material">
              Material
            </label>

            <select
              id="material"
              .value=${this.formData.material}
              @change=${e =>
                this.updateField('material', e.target.value)}
            >
              <option value="">Por definir</option>
              <option value="Polipropileno">Polipropileno</option>
              <option value="Cartón corrugado">Cartón corrugado</option>
              <option value="PVC">PVC</option>
              <option value="Acrílico">Acrílico</option>
              <option value="Otro">Otro material</option>
            </select>
          </div>

          <div class="field">
            <label for="dimensions">
              Medidas aproximadas
            </label>

            <input
              id="dimensions"
              type="text"
              placeholder="Ej. 40 × 30 × 150 cm"
              .value=${this.formData.dimensions}
              @input=${e =>
                this.updateField('dimensions', e.target.value)}
            />
          </div>

          <div class="field">
            <label for="date">
              Fecha requerida
            </label>

            <input
              id="date"
              type="date"
              .value=${this.formData.date}
              aria-invalid=${String(!!this.errors.date)}
              @change=${e =>
                this.updateField('date', e.target.value)}
            />

            ${this.fieldError('date')}
          </div>

          <div class="field full">
            <label for="description">
              Describe tu proyecto *
            </label>

            <textarea
              id="description"
              placeholder="¿Qué producto necesitas? ¿Dónde se utilizará? ¿Qué quieres destacar?"
              .value=${this.formData.description}
              aria-invalid=${String(!!this.errors.description)}
              @input=${e =>
                this.updateField('description', e.target.value)}
            ></textarea>

            ${this.fieldError('description')}
          </div>

          <div class="field full">
            <label for="attachment">
              Archivo de referencia
            </label>

            <div class="upload">
              <span class="upload-icon" aria-hidden="true">
                ↑
              </span>

              <span class="upload-title">
                Adjunta tu diseño o referencia
              </span>

              <span class="field-hint">
                PNG, JPG, WebP o PDF · Máximo 10 MB
              </span>

              <input
                id="attachment"
                type="file"
                accept=".png,.jpg,.jpeg,.webp,.pdf"
                @change=${this.handleFile}
              />

              ${this.attachment
                ? html`
                    <span class="field-hint">
                      ${this.attachment.name}
                    </span>
                  `
                : nothing}
            </div>

            ${this.fieldError('attachment')}
          </div>
        </div>
      </div>
    `;
  }

  renderStepThree() {
    return html`
      <div class="step-content">
        <span class="step-index">
          03 / HAGÁMOSLO REALIDAD
        </span>

        <h3 class="step-title" tabindex="-1">
          ¿CON QUIÉN HABLAMOS?
        </h3>

        <p class="step-description">
          Déjanos tus datos para preparar
          el contacto comercial.
        </p>

        <div class="fields">
          <div class="field">
            <label for="name">
              Nombre completo *
            </label>

            <input
              id="name"
              type="text"
              autocomplete="name"
              placeholder="Tu nombre"
              .value=${this.formData.name}
              aria-invalid=${String(!!this.errors.name)}
              @input=${e =>
                this.updateField('name', e.target.value)}
            />

            ${this.fieldError('name')}
          </div>

          <div class="field">
            <label for="company">
              Empresa *
            </label>

            <input
              id="company"
              type="text"
              autocomplete="organization"
              placeholder="Nombre de tu empresa"
              .value=${this.formData.company}
              aria-invalid=${String(!!this.errors.company)}
              @input=${e =>
                this.updateField('company', e.target.value)}
            />

            ${this.fieldError('company')}
          </div>

          <div class="field">
            <label for="email">
              Correo electrónico *
            </label>

            <input
              id="email"
              type="email"
              autocomplete="email"
              placeholder="nombre@empresa.com"
              .value=${this.formData.email}
              aria-invalid=${String(!!this.errors.email)}
              @input=${e =>
                this.updateField('email', e.target.value)}
            />

            ${this.fieldError('email')}
          </div>

          <div class="field">
            <label for="phone">
              Teléfono *
            </label>

            <input
              id="phone"
              type="tel"
              autocomplete="tel"
              placeholder="+52 55 0000 0000"
              .value=${this.formData.phone}
              aria-invalid=${String(!!this.errors.phone)}
              @input=${e =>
                this.updateField('phone', e.target.value)}
            />

            ${this.fieldError('phone')}
          </div>
        </div>
      </div>
    `;
  }

  renderReview() {
    const selectedProducts = PRODUCTS
      .filter(product =>
        this.formData.products.includes(product.id))
      .map(product => product.name)
      .join(', ');

    const items = [
      ['Productos', selectedProducts],
      ['Cantidad', this.formData.quantity],
      ['Material', this.formData.material || 'Por definir'],
      ['Medidas', this.formData.dimensions || 'Por definir'],
      ['Fecha', this.formData.date || 'Por definir'],
      ['Descripción', this.formData.description],
      ['Nombre', this.formData.name],
      ['Empresa', this.formData.company],
      ['Correo', this.formData.email],
      ['Teléfono', this.formData.phone],
      [
        'Archivo',
        this.attachment?.name || 'Sin archivo adjunto',
      ],
    ];

    return html`
      <div class="step-content">
        <span class="step-index">
          REVISIÓN FINAL
        </span>

        <h3 class="step-title" tabindex="-1">
          TODO LISTO PARA EMPEZAR.
        </h3>

        <p class="step-description">
          Revisa los detalles de tu solicitud.
        </p>

        <dl class="review">
          ${items.map(([label, value]) => html`
            <div class="review-item">
              <dt>${label}</dt>
              <dd>${value}</dd>
            </div>
          `)}
        </dl>

        <div class="review-notice" role="status">
          <strong>Solicitud preparada.</strong>
          Todavía no se ha enviado.
          Falta conectar el formulario con el
          servicio que recibirá las cotizaciones.
        </div>
      </div>
    `;
  }

  render() {
    return html`
      <section
        class="contact"
        id="contacto"
        aria-labelledby="contact-title"
      >
        <div class="container">
          <div class="section-top">
            <span class="section-index">
              ¿ Tienes un proyecto <br> en mente ?
            </span>

            <span class="section-meta">
              Start Something Big
            </span>
          </div>

          <div class="heading">
            <h2
              class="heading-title"
              id="contact-title"
            >
              <span>HAGÁMOSLO</span>
              <span class="highlight">
                 POP.
              </span>
            </h2>

            <p class="heading-description">
              De una idea en papel a una exhibición
              que nadie pueda ignorar.
              Cuéntanos qué imaginas.
            </p>
          </div>

          <div class="builder">
            <div class="builder-top">
              <span class="builder-label">
                TU PROYECTO COMIENZA AQUÍ
              </span>

              <span class="builder-step">
                ${String(this.step).padStart(2, '0')} / 03
              </span>
            </div>

            <div class="progress">
              ${[1, 2, 3].map(n => html`
                <span
                  class="progress-segment ${n <= this.step
                    ? 'active'
                    : ''}"
                ></span>
              `)}
            </div>

            ${this.review
              ? this.renderReview()
              : this.step === 1
                ? this.renderStepOne()
                : this.step === 2
                  ? this.renderStepTwo()
                  : this.renderStepThree()}

            <div class="actions">
              <button
                class="button button-secondary"
                type="button"
                ?disabled=${this.step === 1 && !this.review}
                @click=${this.previousStep}
              >
                ← Anterior
              </button>

              ${!this.review
                ? html`
                    <button
                      class="button button-primary"
                      type="button"
                      @click=${this.nextStep}
                    >
                      ${this.step === 3
                        ? 'Revisar solicitud'
                        : 'Siguiente'}
                      →
                    </button>
                  `
                : html`
                    <button
                      class="button button-primary"
                      type="button"
                      disabled
                      title="Envío pendiente de configurar"
                    >
                      Envío pendiente
                    </button>
                  `}
            </div>
          </div>

          <div class="section-bottom">
            <span class="bottom-text">
              POPART® — IDEAS QUE TOMAN FORMA
            </span>

            <div
              class="bottom-colors"
              aria-hidden="true"
            >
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

customElements.define('pop-contact', PopContact);
