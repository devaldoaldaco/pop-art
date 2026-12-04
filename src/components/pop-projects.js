
import { LitElement, html, css } from 'lit';
import { projects } from '../config/projects.js';

export class PopProjects extends LitElement {
  static properties = {
    activeIndex: { state: true },
  };

  constructor() {
    super();

    this.activeIndex = 0;
    this.projects = projects;

    this.observer = null;
    this.resizeObserver = null;

    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartScroll = 0;
    this.dragMoved = false;
    this.pointerId = null;
    this.wheelAccumulator = 0;
    this.wheelReleaseTimer = null;
    this.isWheelNavigating = false;

    this.onScroll = this.onScroll.bind(this);
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onWheel = this.onWheel.bind(this);
  }

  static styles = css`
    :host {
      display: block;

      --projects-red: #e73535;
      --projects-blue: #0758c9;
      --projects-yellow: #ffcf00;
      --projects-black: #171b25;
      --projects-white: #f8f8f6;

      color: var(--projects-black);
      background: var(--projects-white);
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button,
    a {
      -webkit-tap-highlight-color: transparent;
    }

    button:focus-visible,
    a:focus-visible {
      outline: 3px solid var(--projects-blue);
      outline-offset: 4px;
    }

    /* SECCIÓN */

    .projects {
      position: relative;
      min-height: 100svh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 110px 0 120px;
      overflow: hidden;
    }

    .container {
      width: min(100% - 80px, 1600px);
      margin-inline: auto;
    }

    /* ENCABEZADO */

    .section-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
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
      color: var(--projects-red);
      font-size: 34px;
      font-weight: 300;
      line-height: 1;
    }

    .section-meta {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .heading {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      align-items: end;
      gap: 60px;
      margin-bottom: 35px;
    }

    .heading-title {
      max-width: 1000px;
      margin: 0;

      font-size: clamp(38px, 5vw, 76px);
      font-weight: 900;
      line-height: 0.98;
      letter-spacing: -0.065em;
      text-transform: uppercase;
      text-wrap: balance;
    }

    .heading-title span {
      display: block;
      color: var(--projects-red);
      font-style: italic;
    }

    .heading-description {
      max-width: 430px;
      margin: 0;
      padding-left: 24px;
      border-left: 2px solid var(--projects-black);

      font-size: 17px;
      line-height: 1.65;
      color: #555b65;
    }

    /* GALERÍA HORIZONTAL */

    .gallery {
      display: flex;
      gap: 28px;

      padding:
        0 max(40px, calc((100vw - 1600px) / 2))
        30px;

      overflow-x: auto;
      overflow-y: hidden;

      scroll-snap-type: x mandatory;
      scroll-padding-inline: 40px;
      scroll-behavior: smooth;

      scrollbar-width: none;
      cursor: grab;
      touch-action: pan-y;
      user-select: none;
    }

    .gallery::-webkit-scrollbar {
      display: none;
    }

    .gallery.dragging {
      cursor: grabbing;
      scroll-snap-type: none;
      scroll-behavior: auto;
    }

    /* TARJETAS EDITORIALES */

    .project {
      position: relative;
      flex: 0 0 min(76vw, 1120px);
      min-width: 0;
      scroll-snap-align: center;
    }

    .project-visual {
      position: relative;
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 580px;
      overflow: hidden;
      background: var(--project-background);
      isolation: isolate;
    }

    .project-visual::before {
      content: '';
      position: absolute;
      width: 440px;
      height: 440px;
      border: 1px solid rgba(23, 27, 37, 0.1);
      border-radius: 50%;
      right: 10%;
      top: 50%;
      transform: translateY(-50%);
      pointer-events: none;
    }

    .project-visual::after {
      content: '';
      position: absolute;
      right: -90px;
      bottom: -130px;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: var(--project-accent);
      opacity: 0.12;
      pointer-events: none;
    }

    .project-content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: clamp(30px, 4vw, 60px);
    }

    .project-category {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    .project-category::before {
      content: '';
      width: 26px;
      height: 3px;
      background: var(--project-accent);
    }

    .project-title {
      max-width: 460px;
      margin: 0;
      font-size: clamp(38px, 4.2vw, 72px);
      font-weight: 900;
      line-height: 0.98;
      letter-spacing: -0.065em;
      text-transform: uppercase;
    }

    .project-subtitle {
      display: block;
      margin-top: 20px;
      font-size: 15px;
      font-weight: 800;
    }

    .project-number {
      position: absolute;
      right: 35px;
      top: 25px;
      z-index: 3;
      font-size: 15px;
      font-weight: 900;
      letter-spacing: 0.1em;
    }

    /* IMAGEN DEL PRODUCTO */

    .project-image-wrap {
      position: relative;
      display: grid;
      place-items: center;
      min-width: 0;
      padding: 30px;
      overflow: hidden;
    }

    .project-image {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      max-height: 510px;
      object-fit: contain;
      pointer-events: none;

      filter: drop-shadow(
        15px 25px 20px rgba(0, 0, 0, 0.12)
      );

      transition:
        transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1),
        opacity 600ms ease;
    }

    .project:hover .project-image {
      transform: translateY(-14px) scale(1.04);
    }

    /* INFORMACIÓN INFERIOR */

    .project-details {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: start;
      gap: 40px;
      padding: 28px 4px 10px;
    }

    .project-description {
      max-width: 560px;
      margin: 0;
      font-size: 15px;
      line-height: 1.7;
      color: #555b65;
    }

    .project-tags {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 8px;
      max-width: 350px;
    }

    .project-tag {
      padding: 9px 13px;
      border: 1px solid #d4d5d8;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 700;
      white-space: nowrap;
    }

    .concept-label {
      display: block;
      margin-top: 14px;
      color: #777c84;
      font-size: 11px;
    }

    /* NAVEGACIÓN */

    .gallery-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 30px;
      margin-top: 45px;
    }

    .gallery-progress {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .progress-count {
      font-size: 14px;
      font-weight: 900;
      letter-spacing: 0.08em;
      white-space: nowrap;
    }

    .progress-track {
      width: clamp(100px, 18vw, 260px);
      height: 3px;
      background: #d8d8d8;
      overflow: hidden;
    }

    .progress-fill {
      width: 100%;
      height: 100%;
      background: var(--projects-red);
      transform-origin: left;
      transition: transform 450ms ease;
    }

    .gallery-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .navigation-button {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      border: 1px solid var(--projects-black);
      border-radius: 50%;
      background: transparent;
      color: var(--projects-black);
      font-size: 25px;
      cursor: pointer;

      transition:
        background 250ms ease,
        color 250ms ease,
        transform 250ms ease;
    }

    .navigation-button:hover:not(:disabled) {
      background: var(--projects-black);
      color: white;
      transform: scale(1.05);
    }

    .navigation-button:disabled {
      opacity: 0.25;
      cursor: not-allowed;
    }

    .gallery-instruction {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    /* REVELADO */

    .reveal {
      opacity: 0;
      transform: translateY(35px);
      transition:
        opacity 800ms ease,
        transform 800ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* TABLET */

    @media (max-width: 1100px) {
      .container {
        width: calc(100% - 48px);
      }

      .projects {
        min-height: auto;
        display: block;
        padding: 80px 0;
      }

      .heading {
        grid-template-columns: 1fr;
        gap: 25px;
      }

      .heading-description {
        max-width: 600px;
      }

      .gallery {
        padding-inline: 24px;
        scroll-padding-inline: 24px;
      }

      .project {
        flex-basis: 85vw;
      }

      .project-visual {
        min-height: 500px;
      }

      .project-title {
        font-size: clamp(36px, 5vw, 60px);
      }

      .project-details {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .project-tags {
        justify-content: flex-start;
        max-width: none;
      }
    }

    /* MOBILE */

    @media (max-width: 700px) {
      .container {
        width: calc(100% - 32px);
      }

      .projects {
        padding: 65px 0 75px;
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

      .gallery {
        gap: 14px;
        padding-inline: 16px;
        scroll-padding-inline: 16px;
        touch-action: pan-x pan-y;
      }

      .project {
        flex-basis: 88vw;
      }

      .project-visual {
        grid-template-columns: 1fr;
        grid-template-rows: auto 1fr;
        min-height: 620px;
      }

      .project-content {
        min-height: 260px;
        padding: 28px;
      }

      .project-title {
        font-size: clamp(36px, 9vw, 50px);
      }

      .project-subtitle {
        margin-top: 12px;
        font-size: 13px;
      }

      .project-image-wrap {
        min-height: 330px;
        padding: 0 20px 20px;
      }

      .project-image {
        max-height: 330px;
      }

      .project-number {
        top: 25px;
        right: 25px;
      }

      .project-details {
        padding-top: 20px;
      }

      .project-description {
        font-size: 13px;
      }

      .project-tag {
        font-size: 9px;
      }

      .gallery-footer {
        flex-wrap: wrap;
        margin-top: 30px;
      }

      .gallery-instruction {
        display: none;
      }

      .navigation-button {
        width: 46px;
        height: 46px;
        font-size: 21px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }

      .reveal {
        opacity: 1;
        transform: none;
      }
    }
  `;

  firstUpdated() {
    const gallery = this.renderRoot.querySelector('.gallery');

    gallery.addEventListener('scroll', this.onScroll, {
      passive: true,
    });

    gallery.addEventListener('pointerdown', this.onPointerDown);
    gallery.addEventListener('pointermove', this.onPointerMove);
    gallery.addEventListener('pointerup', this.onPointerUp);
    gallery.addEventListener('pointercancel', this.onPointerUp);
    gallery.addEventListener('lostpointercapture', this.onPointerUp);
    gallery.addEventListener('keydown', this.onKeyDown);
    gallery.addEventListener('wheel', this.onWheel, {
      passive: false,
    });

    this.resizeObserver = new ResizeObserver(() => {
      this.onScroll();
    });

    this.resizeObserver.observe(gallery);

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!reducedMotion && 'IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              this.observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );

      this.renderRoot
        .querySelectorAll('.reveal')
        .forEach((element) => this.observer.observe(element));
    } else {
      this.renderRoot
        .querySelectorAll('.reveal')
        .forEach((element) => element.classList.add('visible'));
    }

    this.onScroll();
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    this.observer?.disconnect();
    this.resizeObserver?.disconnect();

    const gallery = this.renderRoot?.querySelector('.gallery');

    if (!gallery) return;

    gallery.removeEventListener('scroll', this.onScroll);
    gallery.removeEventListener('pointerdown', this.onPointerDown);
    gallery.removeEventListener('pointermove', this.onPointerMove);
    gallery.removeEventListener('pointerup', this.onPointerUp);
    gallery.removeEventListener('pointercancel', this.onPointerUp);
    gallery.removeEventListener('lostpointercapture', this.onPointerUp);
    gallery.removeEventListener('keydown', this.onKeyDown);
    gallery.removeEventListener('wheel', this.onWheel);

    if (this.wheelReleaseTimer !== null) {
      window.clearTimeout(this.wheelReleaseTimer);
      this.wheelReleaseTimer = null;
    }
  }

  onScroll() {
    const gallery = this.renderRoot.querySelector('.gallery');
    const cards = [...gallery.querySelectorAll('.project')];

    if (!cards.length) return;

    const galleryCenter =
      gallery.scrollLeft + gallery.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter =
        card.offsetLeft - gallery.offsetLeft +
        card.offsetWidth / 2;

      const distance = Math.abs(cardCenter - galleryCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== this.activeIndex) {
      this.activeIndex = closestIndex;
    }
  }

  goToProject(index) {
    const target = Math.max(
      0,
      Math.min(index, this.projects.length - 1)
    );

    const gallery = this.renderRoot.querySelector('.gallery');
    const cards = gallery.querySelectorAll('.project');
    const card = cards[target];

    if (!card) return;

    const left =
      card.offsetLeft - gallery.offsetLeft -
      (gallery.clientWidth - card.offsetWidth) / 2;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    gallery.scrollTo({
      left,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });

    this.activeIndex = target;
  }

  previousProject() {
    this.goToProject(this.activeIndex - 1);
  }

  nextProject() {
    this.goToProject(this.activeIndex + 1);
  }

  onPointerDown(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) {
      return;
    }

    const gallery = event.currentTarget;

    this.isDragging = true;
    this.dragMoved = false;
    this.pointerId = event.pointerId;
    this.dragStartX = event.clientX;
    this.dragStartScroll = gallery.scrollLeft;
    this.wheelAccumulator = 0;

    gallery.setPointerCapture(event.pointerId);
    gallery.classList.add('dragging');
  }

  onPointerMove(event) {
    if (
      !this.isDragging ||
      event.pointerId !== this.pointerId
    ) {
      return;
    }

    const delta = event.clientX - this.dragStartX;

    if (Math.abs(delta) > 5) {
      this.dragMoved = true;
    }

    event.currentTarget.scrollLeft =
      this.dragStartScroll - delta;
  }

  onPointerUp(event) {
    if (
      this.pointerId !== null &&
      event.pointerId !== this.pointerId
    ) {
      return;
    }

    this.isDragging = false;
    this.pointerId = null;

    const gallery = event.currentTarget;
    gallery.classList.remove('dragging');

    if (
      event.pointerId !== undefined &&
      gallery.hasPointerCapture(event.pointerId)
    ) {
      gallery.releasePointerCapture(event.pointerId);
    }
  }

  onKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextProject();
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previousProject();
    }
  }

  onWheel(event) {
    const deltaY = event.deltaY;
    const deltaX = event.deltaX;

    const dominantDelta =
      Math.abs(deltaY) >= Math.abs(deltaX)
        ? deltaY
        : deltaX;

    if (!Number.isFinite(dominantDelta) || dominantDelta === 0) {
      return;
    }

    const isVerticalIntent =
      Math.abs(deltaY) >= Math.abs(deltaX);

    if (isVerticalIntent) {
      const normalizedDelta =
        dominantDelta *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1);

      const wantsNext = normalizedDelta > 0;
      const atFirst = this.activeIndex <= 0;
      const atLast =
        this.activeIndex >= this.projects.length - 1;

      // Allow normal page scroll when user tries to leave
      // the section at its boundaries.
      if ((wantsNext && atLast) || (!wantsNext && atFirst)) {
        return;
      }

      event.preventDefault();

      if (this.isWheelNavigating) {
        return;
      }

      if (Math.abs(normalizedDelta) < 4) {
        return;
      }

      this.wheelAccumulator += normalizedDelta;

      const threshold = 70;

      if (Math.abs(this.wheelAccumulator) < threshold) {
        return;
      }

      const goNext = this.wheelAccumulator > 0;

      this.wheelAccumulator = 0;

      if (goNext) {
        this.nextProject();
      } else {
        this.previousProject();
      }

      this.isWheelNavigating = true;

      if (this.wheelReleaseTimer !== null) {
        window.clearTimeout(this.wheelReleaseTimer);
      }

      this.wheelReleaseTimer = window.setTimeout(() => {
        this.isWheelNavigating = false;
        this.wheelAccumulator = 0;
        this.wheelReleaseTimer = null;
      }, 520);

      return;
    }

    const gallery = event.currentTarget;
    const maxScroll =
      gallery.scrollWidth - gallery.clientWidth;

    if (maxScroll <= 0) {
      return;
    }

    const next = Math.min(
      maxScroll,
      Math.max(0, gallery.scrollLeft + dominantDelta)
    );

    if (next === gallery.scrollLeft) {
      return;
    }

    event.preventDefault();
    gallery.scrollLeft = next;
  }

  renderProject(project) {
    return html`
      <article
        class="project"
        aria-label="Proyecto ${project.number}: ${project.subtitle}"
      >
        <div
          class="project-visual"
          style="
            --project-background: ${project.background};
            --project-accent: ${project.accent};
          "
        >
          <span class="project-number">
            ${project.number} / 0${this.projects.length}
          </span>

          <div class="project-content">
            <span class="project-category">
              ${project.category}
            </span>

            <div>
              <h3 class="project-title">
                ${project.title}
              </h3>

              <span class="project-subtitle">
                ${project.subtitle}
              </span>
            </div>
          </div>

          <div class="project-image-wrap">
            <img
              class="project-image"
              src=${project.image}
              alt=${project.imageAlt}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
        </div>

        <div class="project-details">
          <div>
            <p class="project-description">
              ${project.description}
            </p>

            ${project.concept
              ? html`
                  <span class="concept-label">
                    Proyecto conceptual · Visualización ilustrativa
                  </span>
                `
              : ''}
          </div>

          <div class="project-tags">
            ${project.materials.map(
              (material) => html`
                <span class="project-tag">
                  ${material}
                </span>
              `
            )}
          </div>
        </div>
      </article>
    `;
  }

  render() {
    const current = String(this.activeIndex + 1).padStart(2, '0');
    const total = String(this.projects.length).padStart(2, '0');

    return html`
      <section
        class="projects"
        id="proyectos"
        aria-labelledby="projects-title"
      >
        <div class="container">
          <div class="section-top reveal">
            <span class="section-index">
              Nuestros <br /> Proyectos
            </span>

            <span class="section-meta">
              Selected Work / POPART
            </span>
          </div>

          <div class="heading reveal">
            <h2 class="heading-title" id="projects-title">
              No hacemos
              lo mismo.
              <span>Hacemos que destaque.</span>
            </h2>

            <p class="heading-description">
              Cada proyecto es una oportunidad para
              transformar una idea en una solución
              de exhibición que conecta con el consumidor.
            </p>
          </div>
        </div>

        <div
          class="gallery"
          tabindex="0"
          role="region"
          aria-label="Galería horizontal de proyectos POPART. Arrastra o usa el scroll para navegar."
        >
          ${this.projects.map(
            (project) => this.renderProject(project)
          )}
        </div>

        <div class="container">
          <div class="gallery-footer">
            <div class="gallery-progress">
              <span
                class="progress-count"
                aria-live="polite"
                aria-atomic="true"
              >
                ${current} / ${total}
              </span>

              <div class="progress-track" aria-hidden="true">
                <div
                  class="progress-fill"
                  style="transform: scaleX(${(this.activeIndex + 1) / this.projects.length})"
                ></div>
              </div>
            </div>

            <span class="gallery-instruction">
              Arrastra para explorar ↔
            </span>

            <div class="gallery-actions">
              <button
                class="navigation-button"
                type="button"
                aria-label="Proyecto anterior"
                ?disabled=${this.activeIndex === 0}
                @click=${this.previousProject}
              >
                ←
              </button>

              <button
                class="navigation-button"
                type="button"
                aria-label="Proyecto siguiente"
                ?disabled=${this.activeIndex === this.projects.length - 1}
                @click=${this.nextProject}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('pop-projects', PopProjects);
