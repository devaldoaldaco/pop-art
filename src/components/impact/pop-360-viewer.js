
import { LitElement, html, css } from 'lit';
import * as THREE from 'three';

export class Pop360Viewer extends LitElement {
  static properties = {
    src: { type: String },
    loading: { state: true },
    error: { state: true },
  };

  constructor() {
    super();

    this.src = '';
    this.loading = true;
    this.error = false;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.sphere = null;
    this.texture = null;

    this.yaw = 0;
    this.pitch = 0;

    this.pointerId = null;
    this.pointerX = 0;
    this.pointerY = 0;

    this.frameId = null;
    this.resizeObserver = null;
    this.loadId = 0;

    this.raycaster = new THREE.Raycaster();
    this.center = new THREE.Vector2(0, 0);

    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onResize = this.onResize.bind(this);
    this.animate = this.animate.bind(this);
  }

  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 420px;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .viewer {
      position: relative;
      width: 100%;
      height: 100%;
      min-height: inherit;
      overflow: hidden;
      border-radius: 16px;
      background: #171b25;
    }

    .canvas-container {
      position: absolute;
      inset: 0;
      cursor: grab;
      touch-action: none;
      user-select: none;
    }

    .canvas-container.dragging {
      cursor: grabbing;
    }

    .canvas-container:focus-visible {
      outline: 3px solid #ffcf00;
      outline-offset: -4px;
    }

    canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    .message {
      position: absolute;
      inset: 0;
      z-index: 5;
      display: grid;
      place-items: center;
      padding: 24px;
      background: #171b25;
      color: white;
      text-align: center;
      font-size: 14px;
    }

    @media (max-width: 700px) {
      :host {
        min-height: 450px;
      }

      .viewer {
        border-radius: 10px;
      }
    }
  `;

  render() {
    return html`
      <div class="viewer">
        <div
          class="canvas-container"
          tabindex="0"
          role="region"
          aria-label="Explora el supermercado arrastrando o utilizando las flechas del teclado"
        ></div>

        ${this.loading
          ? html`
              <div class="message" role="status">
                Cargando supermercado...
              </div>
            `
          : ''}

        ${this.error
          ? html`
              <div class="message" role="alert">
                No se pudo cargar la imagen.
              </div>
            `
          : ''}
      </div>
    `;
  }

  firstUpdated() {
    this.initThree();

    this.resizeObserver = new ResizeObserver(
      this.onResize
    );

    this.resizeObserver.observe(this);

    this.loadPanorama();
    this.animate();
  }

  updated(changed) {
    if (changed.has('src') && this.renderer) {
      this.loadPanorama();
    }
  }

  initThree() {
    const container = this.renderRoot.querySelector(
      '.canvas-container'
    );

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      75,
      1,
      0.1,
      1100
    );

    this.camera.position.set(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });

    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
    );

    container.appendChild(this.renderer.domElement);

    container.addEventListener(
      'pointerdown',
      this.onPointerDown
    );

    container.addEventListener(
      'pointermove',
      this.onPointerMove
    );

    container.addEventListener(
      'pointerup',
      this.onPointerUp
    );

    container.addEventListener(
      'pointercancel',
      this.onPointerUp
    );

    container.addEventListener(
      'keydown',
      this.onKeyDown
    );

    this.onResize();
  }

  loadPanorama() {
    if (!this.scene || !this.src) return;

    const loadId = ++this.loadId;

    this.loading = true;
    this.error = false;

    new THREE.TextureLoader().load(
      this.src,

      (texture) => {
        if (
          !this.isConnected ||
          loadId !== this.loadId
        ) {
          texture.dispose();
          return;
        }

        texture.colorSpace = THREE.SRGBColorSpace;

        if (this.sphere) {
          this.scene.remove(this.sphere);
          this.sphere.geometry.dispose();
          this.sphere.material.dispose();
        }

        this.texture?.dispose();
        this.texture = texture;

        const geometry = new THREE.SphereGeometry(
          500,
          64,
          40
        );

        geometry.scale(-1, 1, 1);

        const material = new THREE.MeshBasicMaterial({
          map: texture,
          side: THREE.FrontSide,
        });

        this.sphere = new THREE.Mesh(
          geometry,
          material
        );

        this.scene.add(this.sphere);

        this.loading = false;
        this.error = false;

        this.updateCamera();
      },

      undefined,

      () => {
        if (loadId !== this.loadId) return;

        this.loading = false;
        this.error = true;
      }
    );
  }

  updateCamera() {
    if (!this.camera) return;

    const direction = new THREE.Vector3(
      Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      -Math.cos(this.yaw) * Math.cos(this.pitch)
    );

    this.camera.lookAt(direction);
    this.camera.updateMatrixWorld();

    this.emitCenterChange();
  }

  emitCenterChange() {
    if (!this.sphere || !this.camera) return;

    this.raycaster.setFromCamera(
      this.center,
      this.camera
    );

    const intersections = this.raycaster.intersectObject(
      this.sphere
    );

    if (!intersections.length) return;

    const uv = intersections[0].uv;

    if (!uv) return;

    // Coordenadas normalizadas de la textura.
    // x=0 es el borde izquierdo.
    // y=0 es el borde superior.

    const x = uv.x;
    const y = 1 - uv.y;

    this.dispatchEvent(
      new CustomEvent('camera-change', {
        detail: {
          x,
          y,
          yaw: THREE.MathUtils.radToDeg(this.yaw),
          pitch: THREE.MathUtils.radToDeg(this.pitch),
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  onPointerDown(event) {
    if (
      event.pointerType === 'mouse' &&
      event.button !== 0
    ) {
      return;
    }

    this.pointerId = event.pointerId;
    this.pointerX = event.clientX;
    this.pointerY = event.clientY;

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    event.currentTarget.classList.add('dragging');

    this.dispatchEvent(
      new CustomEvent('viewer-interaction', {
        bubbles: true,
        composed: true,
      })
    );
  }

  onPointerMove(event) {
    if (event.pointerId !== this.pointerId) {
      return;
    }

    const deltaX = event.clientX - this.pointerX;
    const deltaY = event.clientY - this.pointerY;

    this.pointerX = event.clientX;
    this.pointerY = event.clientY;

    this.yaw -= deltaX * 0.003;
    this.pitch += deltaY * 0.003;

    this.pitch = THREE.MathUtils.clamp(
      this.pitch,
      -Math.PI / 2 + 0.15,
      Math.PI / 2 - 0.15
    );

    this.updateCamera();
  }

  onPointerUp(event) {
    if (event.pointerId !== this.pointerId) {
      return;
    }

    this.pointerId = null;

    event.currentTarget.classList.remove('dragging');

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }
  }

  onKeyDown(event) {
    const step = THREE.MathUtils.degToRad(5);

    switch (event.key) {
      case 'ArrowLeft':
        this.yaw += step;
        break;

      case 'ArrowRight':
        this.yaw -= step;
        break;

      case 'ArrowUp':
        this.pitch += step;
        break;

      case 'ArrowDown':
        this.pitch -= step;
        break;

      default:
        return;
    }

    event.preventDefault();

    this.pitch = THREE.MathUtils.clamp(
      this.pitch,
      -Math.PI / 2 + 0.15,
      Math.PI / 2 - 0.15
    );

    this.updateCamera();

    this.dispatchEvent(
      new CustomEvent('viewer-interaction', {
        bubbles: true,
        composed: true,
      })
    );
  }

  // Orientar la cámara hacia un punto exacto
  // de la imagen usando coordenadas normalizadas.


lookAtImagePoint(x, y) {
  if (!this.sphere || !this.camera) return;

  // Coordenadas normalizadas de la imagen.
  const u = THREE.MathUtils.clamp(x, 0, 1);
  const v = THREE.MathUtils.clamp(y, 0, 1);

  // SphereGeometry utiliza UV horizontal invertida.
  // Además, nuestra esfera está invertida en el eje X.
  const phi = (1 - u) * Math.PI * 2;
  const theta = v * Math.PI;

  // Dirección tridimensional correspondiente
  // al punto exacto de la textura.
  const direction = new THREE.Vector3(
    Math.cos(phi) * Math.sin(theta),
    Math.cos(theta),
    Math.sin(phi) * Math.sin(theta)
  ).normalize();

  // Convertimos la dirección a los mismos
  // ángulos que utiliza updateCamera().
  this.yaw = Math.atan2(
    direction.x,
    -direction.z
  );

  this.pitch = Math.asin(
    THREE.MathUtils.clamp(direction.y, -1, 1)
  );

  this.updateCamera();
}


  onResize() {
    if (!this.renderer || !this.camera) return;

    const width = this.clientWidth;
    const height = this.clientHeight;

    if (!width || !height) return;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height, false);

    this.updateCamera();
  }

  animate() {
    this.frameId = requestAnimationFrame(this.animate);

    if (!this.renderer || !this.camera) return;

    this.renderer.render(
      this.scene,
      this.camera
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    this.loadId++;

    cancelAnimationFrame(this.frameId);
    this.resizeObserver?.disconnect();

    const container = this.renderRoot.querySelector(
      '.canvas-container'
    );

    container?.removeEventListener(
      'pointerdown',
      this.onPointerDown
    );

    container?.removeEventListener(
      'pointermove',
      this.onPointerMove
    );

    container?.removeEventListener(
      'pointerup',
      this.onPointerUp
    );

    container?.removeEventListener(
      'pointercancel',
      this.onPointerUp
    );

    container?.removeEventListener(
      'keydown',
      this.onKeyDown
    );

    if (this.sphere) {
      this.scene?.remove(this.sphere);
      this.sphere.geometry.dispose();
      this.sphere.material.dispose();
    }

    this.texture?.dispose();
    this.renderer?.dispose();
    this.renderer?.domElement.remove();

    this.renderer = null;
    this.scene = null;
    this.sphere = null;
    this.texture = null;
  }
}

customElements.define('pop-360-viewer', Pop360Viewer);
