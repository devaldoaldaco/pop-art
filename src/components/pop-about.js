
import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import aboutVideo from '../assets/video.mp4';

export class PopAbout extends LitElement {
  static properties = {
    started: { state: true },
    videoFinished: { state: true },
    videoFailed: { state: true },
    videoBlocked: { state: true },
    projectCount: { state: true },
    followupPercent: { state: true },
    reducedMotion: { state: true },
  };

  constructor() {
    super();

    this.started = false;
    this.videoFinished = false;
    this.videoFailed = false;
    this.videoBlocked = false;
    this.projectCount = 0;
    this.followupPercent = 0;
    this.reducedMotion = false;

    this.targetCount = 100;

    this.observer = null;
    this.motionQuery = null;
    this.counterFrame = null;
    this.counterStart = null;
    this.counterStarted = false;
    this.followupFrame = null;
    this.followupStart = null;
    this.followupStarted = false;

    this.handleIntersection =
      this.handleIntersection.bind(this);

    this.handleMotionChange =
      this.handleMotionChange.bind(this);

    this.handleVideoEnded =
      this.handleVideoEnded.bind(this);

    this.handleVideoError =
      this.handleVideoError.bind(this);
  }

  static styles = css`
    :host {
      display: block;
      width: 100%;

      --about-white: #f8f8f6;
      --about-black: #171b25;
      --about-red: #e73535;
      --about-blue: #0758c9;
      --about-yellow: #ffcf00;
      --about-icon-stroke: 7;
      --about-counter-plus-size: clamp(40.8px, 4.25vw, 72.25px);

      background: var(--about-white);
      color: var(--about-black);
      font-family: inherit;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button {
      font: inherit;
    }

    button:focus-visible {
      outline: 3px solid var(--about-blue);
      outline-offset: 4px;
    }

    /* =========================
       SECCIÓN
    ========================= */

    .about {
      position: relative;
      width: 100%;
      min-height: 100svh;
      overflow: hidden;
      isolation: isolate;
      background: var(--about-white);
    }

    /* =========================
       VIDEO DE FONDO
    ========================= */

    .video-background {
      position: absolute;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      background: var(--about-white);
      pointer-events: none;
    }

    .about-video {
      position: absolute;
      top: 0;
      left: 12%;

      width: 100%;
      height: 100%;

      object-fit: cover;
      object-position: center;

      display: block;
    }

    .video-overlay {
      position: absolute;
      inset: 0;
      z-index: 1;

      background: linear-gradient(
        90deg,
        rgba(248, 248, 246, 0.98) 0%,
        rgba(248, 248, 246, 0.92) 24%,
        rgba(248, 248, 246, 0.58) 42%,
        rgba(248, 248, 246, 0.04) 65%,
        rgba(248, 248, 246, 0) 100%
      );
    }

    /* =========================
       CONTENIDO
    ========================= */

    .content {
      position: relative;
      z-index: 3;

      display: flex;
      flex-direction: column;
      justify-content: space-between;

      width: min(calc(100% - 80px), 1600px);
      min-height: 100svh;

      margin-inline: auto;
      padding: 45px 0;
    }

    /* =========================
       IDENTIFICADOR
    ========================= */

    .section-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .section-index {
      display: inline-flex;
      align-items: center;
      gap: 12px;

      font-size: 12px;
      font-weight: 900;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    .section-index::before {
      content: '+';
      color: var(--about-red);
      font-size: 28px;
      letter-spacing: -0.15em;
    }

    .section-meta {
      color: #59606a;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    /* =========================
       TITULAR IZQUIERDO
    ========================= */

    .heading {
      position: relative;
      z-index: 4;

      width: min(47%, 730px);
      margin: auto 0;
      padding: 65px 0;
    }

    .heading-title {
      margin: 0;

      font-size: clamp(48px, 6.5vw, 105px);
      font-weight: 950;
      line-height: 0.92;
      letter-spacing: -0.075em;
      text-transform: uppercase;
    }

    .heading-title span {
      display: block;
    }

    .heading-title .highlight {
      color: var(--about-red);
      font-style: italic;
    }

    .heading-description {
      max-width: 430px;
      margin: 30px 0 0;
      padding-left: 22px;

      border-left: 4px solid var(--about-yellow);

      color: #424a56;
      font-size: clamp(14px, 1.3vw, 18px);
      line-height: 1.65;
    }

    /* =========================
       FORTALEZAS
    ========================= */

    .strengths {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));

      width: 100%;

      border-top: 1px solid rgba(23, 27, 37, 0.25);

      background: rgba(248, 248, 246, 0.9);

      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }

    .strength {
      min-width: 0;

      padding: 25px clamp(15px, 2vw, 35px);

      border-right: 1px solid rgba(23, 27, 37, 0.2);

      opacity: 0;
      transform: translateY(25px);

      transition:
        opacity 750ms ease,
        transform 750ms cubic-bezier(.2,.8,.2,1);
    }

    .strength:first-child {
      padding-left: 0;
    }

    .strength:last-child {
      border-right: none;
    }

    .about.started .strength {
      opacity: 1;
      transform: translateY(0);
    }

    .about.started .strength:nth-child(2) {
      transition-delay: 180ms;
    }

    .about.started .strength:nth-child(3) {
      transition-delay: 360ms;
    }

    .strength-number {
      display: block;
      margin-bottom: 12px;

      color: var(--about-red);
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.12em;
    }

    /* =========================
       CONTADOR +100
    ========================= */

    .project-counter {
      display: flex;
      align-items: baseline;
      gap: 5px;

      margin-bottom: 12px;

      color: var(--about-black);

      font-size: clamp(48px, 5vw, 85px);
      font-weight: 950;
      line-height: 1;
      letter-spacing: -0.085em;
    }

    .strength-followup .project-counter {
      margin-bottom: 4px;
    }

    .counter-plus {
      color: var(--about-red);
      font-size: var(--about-counter-plus-size);
      font-weight: 950;
    }

    .counter-plus-percent {
      font-weight: 950;
      font-size: 0.92em;
    }

    .counter-value {
      font-variant-numeric: tabular-nums;
    }

    /* =========================
       ICONOS NEGROS
    ========================= */

    .strength-team {
      padding-top: 25px;
    }

    .team-icon-wrap {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .team-icon {
      display: block;
      width: 72px;
      height: 72px;

      fill: none;
      stroke: var(--about-black);
      stroke-width: var(--about-icon-stroke);
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .team-plus-symbol {
      display: inline-block;
      line-height: 1;
      margin: 0 2px;
    }

    .strength-title {
      margin: 0 0 8px;

      font-size: clamp(17px, 1.6vw, 26px);
      font-weight: 950;
      line-height: 1.05;
      letter-spacing: -0.05em;
      text-transform: uppercase;
    }

    .strength-description {
      max-width: 340px;
      margin: 0;

      color: #59606a;
      font-size: 12px;
      line-height: 1.5;
    }

    /* =========================
       FALLBACK
    ========================= */

    .video-fallback {
      position: absolute;
      inset: 0;

      display: grid;
      place-items: center;

      background: var(--about-white);
    }

    .fallback-text {
      color: rgba(23, 27, 37, 0.05);

      font-size: clamp(100px, 20vw, 350px);
      font-weight: 950;
      letter-spacing: -0.1em;
    }

    .play-button {
      position: absolute;
      z-index: 5;

      right: 30px;
      bottom: 30px;

      padding: 13px 22px;

      border: 0;
      border-radius: 999px;

      background: var(--about-black);
      color: white;

      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
    }

    /* =========================
       TABLET
    ========================= */

    @media (max-width: 1100px) {
      .content {
        width: calc(100% - 48px);
      }

      .heading {
        width: min(52%, 620px);
      }

      .heading-title {
        font-size: clamp(45px, 6vw, 80px);
      }

      .about-video {
        left: 16%;
      }

      .strength {
        padding: 20px 15px;
      }
    }

    /* =========================
       MOBILE
    ========================= */

    @media (max-width: 700px) {
      .about,
      .content {
        min-height: 100svh;
      }

      .content {
        width: calc(100% - 32px);
        padding: 25px 0;
      }

      .section-index {
        font-size: 10px;
      }

      .section-meta {
        display: none;
      }

      .heading {
        width: 100%;
        margin: 0;
        padding: 55px 0 90px;
      }

      .heading-title {
        max-width: 430px;
        font-size: clamp(42px, 10vw, 65px);
      }

      .heading-description {
        max-width: 320px;
        font-size: 13px;
      }

      .about-video {
        left: 0;
        width: 100%;
        height: 100%;
        object-position: 65% center;
      }

      .video-overlay {
        background: linear-gradient(
          180deg,
          rgba(248,248,246,0.95) 0%,
          rgba(248,248,246,0.8) 25%,
          rgba(248,248,246,0.15) 50%,
          rgba(248,248,246,0.85) 100%
        );
      }

      .strengths {
        grid-template-columns: 1fr;
      }

      .strength,
      .strength:first-child {
        padding: 18px 12px;

        border-right: none;
        border-bottom: 1px solid rgba(23,27,37,0.15);
      }

      .strength:last-child {
        border-bottom: none;
      }

      .project-counter {
        font-size: 62px;
      }

      .team-icon {
        width: 64px;
        height: 64px;
      }

      .strength-title {
        font-size: 19px;
      }

      .strength-description {
        font-size: 11px;
      }

      .play-button {
        right: 16px;
        bottom: 16px;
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
      }

      .strength {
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

    this.reducedMotion = this.motionQuery.matches;

    this.motionQuery.addEventListener?.(
      'change',
      this.handleMotionChange
    );
  }

  firstUpdated() {
    if (this.reducedMotion) {
      this.started = true;
      this.videoFinished = true;
      this.projectCount = this.targetCount;
      this.followupPercent = 100;
      return;
    }

    if (!('IntersectionObserver' in window)) {
      this.startExperience();
      return;
    }

    this.observer = new IntersectionObserver(
      this.handleIntersection,
      {
        threshold: 0.25,
      }
    );

    this.observer.observe(
      this.renderRoot.querySelector('.about')
    );
  }

  handleIntersection(entries) {
    const isVisible = entries.some(
      (entry) => entry.isIntersecting
    );

    if (!isVisible || this.started) return;

    this.startExperience();

    this.observer?.disconnect();
    this.observer = null;
  }

  async startExperience() {
    if (this.started) return;

    this.started = true;

    this.startCounter();
    this.startFollowupProgress();

    const video = this.renderRoot.querySelector(
      '.about-video'
    );

    if (!video) return;

    try {
      video.currentTime = 0;
      await video.play();
      this.videoBlocked = false;
    } catch {
      this.videoBlocked = true;
    }
  }

  startCounter() {
    if (this.counterStarted) return;

    this.counterStarted = true;
    this.counterStart = null;

    const duration = 1500;

    const step = (timestamp) => {
      if (this.counterStart === null) {
        this.counterStart = timestamp;
      }

      const elapsed = timestamp - this.counterStart;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out for a smoother finish.
      const eased = 1 - Math.pow(1 - progress, 3);

      this.projectCount = Math.round(
        this.targetCount * eased
      );

      if (progress < 1) {
        this.counterFrame = requestAnimationFrame(step);
      } else {
        this.projectCount = this.targetCount;
        this.counterFrame = null;
      }
    };

    this.counterFrame = requestAnimationFrame(step);
  }

  startFollowupProgress() {
    if (this.followupStarted) return;

    this.followupStarted = true;
    this.followupStart = null;

    const duration = 1600;

    const step = (timestamp) => {
      if (this.followupStart === null) {
        this.followupStart = timestamp;
      }

      const elapsed = timestamp - this.followupStart;
      const progress = Math.min(elapsed / duration, 1);

      // Keep same easing feel as the project counter.
      const eased = 1 - Math.pow(1 - progress, 3);

      this.followupPercent = Math.round(100 * eased);

      if (progress < 1) {
        this.followupFrame = requestAnimationFrame(step);
      } else {
        this.followupPercent = 100;
        this.followupFrame = null;
      }
    };

    this.followupFrame = requestAnimationFrame(step);
  }

  handleVideoEnded() {
    this.videoFinished = true;
  }

  handleVideoError() {
    this.videoFailed = true;
  }

  async playManually() {
    const video = this.renderRoot.querySelector(
      '.about-video'
    );

    if (!video) return;

    try {
      video.currentTime = 0;
      await video.play();
      this.videoBlocked = false;
    } catch {
      this.videoBlocked = true;
    }
  }

  handleMotionChange(event) {
    this.reducedMotion = event.matches;

    if (this.reducedMotion) {
      this.renderRoot.querySelector(
        '.about-video'
      )?.pause();

      this.started = true;
      this.videoFinished = true;
      this.projectCount = this.targetCount;
      this.followupPercent = 100;

      if (this.counterFrame !== null) {
        cancelAnimationFrame(this.counterFrame);
        this.counterFrame = null;
      }

      if (this.followupFrame !== null) {
        cancelAnimationFrame(this.followupFrame);
        this.followupFrame = null;
      }
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    this.observer?.disconnect();
    this.observer = null;

    this.motionQuery?.removeEventListener?.(
      'change',
      this.handleMotionChange
    );

    if (this.counterFrame !== null) {
      cancelAnimationFrame(this.counterFrame);
      this.counterFrame = null;
    }

    if (this.followupFrame !== null) {
      cancelAnimationFrame(this.followupFrame);
      this.followupFrame = null;
    }

    this.renderRoot.querySelector(
      '.about-video'
    )?.pause();
  }

  render() {
    return html`
      <section
        class="about ${this.started ? 'started' : ''}"
        id="nosotros"
        aria-labelledby="about-title"
      >
        <!-- VIDEO DE FONDO -->

        <div class="video-background">
          ${this.videoFailed
            ? html`
                <div class="video-fallback" aria-hidden="true">
                  <span class="fallback-text">
                    POPART
                  </span>
                </div>
              `
            : html`
                <video
                  class="about-video"
                  src=${ifDefined(
                    this.started ? aboutVideo : undefined
                  )}
                  muted
                  playsinline
                  preload=${this.started
                    ? 'metadata'
                    : 'none'}
                  aria-hidden="true"
                  @ended=${this.handleVideoEnded}
                  @error=${this.handleVideoError}
                ></video>
              `}

          <div class="video-overlay"></div>
        </div>

        <!-- CONTENIDO -->

        <div class="content">

          <div class="section-top">
            <span class="section-index">
              Quienes <br> somos
            </span>

            <span class="section-meta">
              Why POPART?
            </span>
          </div>

          <div class="heading">
            <h2
              class="heading-title"
              id="about-title"
            >
              <span>NO SOLO</span>
              <span>HACEMOS POP.</span>
              <span class="highlight">
                HACEMOS QUE SUCEDA.
              </span>
            </h2>

            <p class="heading-description">
              Experiencia, acompañamiento y capacidad
              técnica para llevar cada proyecto del
              concepto al punto de venta.
            </p>
          </div>

          <div class="strengths">

            <!-- +100 PROYECTOS -->

            <article class="strength">
              <span class="strength-number">
                01 / EXPERIENCIA
              </span>

              <div
                class="project-counter"
                aria-label="Más de 100 proyectos realizados"
              >
                <span class="counter-plus">+</span>
                <span class="counter-value">
                  ${this.projectCount}
                </span>
              </div>

              <h3 class="strength-title">
                PROYECTOS QUE NOS RESPALDAN.
              </h3>

              <p class="strength-description">
                Más de 100 proyectos desarrollados
                para distintas necesidades comerciales.
              </p>
            </article>

            <!-- SEGUIMIENTO -->

            <article class="strength strength-followup">
              <span class="strength-number">
                02 / SEGUIMIENTO
              </span>

              <div
                class="project-counter"
                aria-label=${`Avance de seguimiento ${this.followupPercent}%`}
              >
                <span class="counter-value">
                  ${this.followupPercent}
                </span>
                <span class="counter-plus counter-plus-percent">%</span>
              </div>

              <h3 class="strength-title">
                DE PRINCIPIO A FIN.
              </h3>

              <p class="strength-description">
                Acompañamiento personalizado desde
                la idea inicial hasta la entrega.
              </p>
            </article>

            <!-- CAPACIDAD -->

            <article class="strength strength-team">
              <span class="strength-number">
                03 / CAPACIDAD
              </span>

              <div class="team-icon-wrap" aria-hidden="true">
                <svg
                  class="team-icon"
                  viewBox="0 0 84 80"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <!-- Avatares -->
                  <circle cx="24" cy="22" r="7" />
                  <path d="M14 47c0-7 4-11 10-11s10 4 10 11" />

                  <circle cx="42" cy="18" r="9" />
                  <path d="M28 50c0-9 6-14 14-14s14 5 14 14" />

                  <circle cx="60" cy="22" r="7" />
                  <path d="M50 47c0-7 4-11 10-11s10 4 10 11" />
                </svg>

                <span class="counter-plus team-plus-symbol">+</span>

                <svg
                  class="team-icon"
                  viewBox="0 0 84 80"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <!-- Computadora -->
                  <rect x="10" y="14" width="64" height="40" rx="4" />
                  <path d="M18 22h48" />
                  <path d="M34 62h16" />
                  <path d="M42 54v8" />
                  <rect x="22" y="66" width="40" height="8" rx="2" />
                </svg>
              </div>

              <h3 class="strength-title">
                EQUIPO ESPECIALIZADO.
              </h3>

              <p class="strength-description">
                Profesionales y maquinaria especializada
                para desarrollar soluciones POP.
              </p>
            </article>

          </div>
        </div>

        ${this.videoBlocked && !this.videoFinished
          ? html`
              <button
                class="play-button"
                type="button"
                @click=${this.playManually}
              >
                Reproducir animación
              </button>
            `
          : ''}
      </section>
    `;
  }
}

customElements.define('pop-about', PopAbout);
