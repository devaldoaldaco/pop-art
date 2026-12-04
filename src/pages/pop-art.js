
import { LitElement, html, css } from 'lit';

import '../components/pop-header.js';
import '../components/pop-hero.js';
import '../components/impact/pop-impact.js';
import '../components/pop-projects.js';
import '../components/pop-clients.js';
import '../components/pop-capabilities.js';
import '../components/pop-about.js';
import '../components/pop-contact.js';
import '../components/pop-footer.js';


export class PopArt extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      min-height: 100vh;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .app {
      width: 100%;
      min-height: 100vh;
    }

    main {
      display: block;
      width: 100%;
    }

    pop-hero,
    pop-impact,
    pop-projects {
      display: block;
      scroll-margin-top: 88px;
    }
  `;

  render() {
    return html`
      <div class="app">
        <pop-header></pop-header>

        <main id="main-content">
          <pop-hero id="inicio"></pop-hero>
          <pop-impact id="experiencia"></pop-impact>
          <pop-projects id="proyectos"></pop-projects>
          <pop-clients id="clientes"></pop-clients>
          <pop-capabilities id="capacidades"></pop-capabilities>
          <pop-about id="nosotros"></pop-about>
          <pop-contact id="contacto"></pop-contact>
          <pop-footer></pop-footer>
        </main>
      </div>
    `;
  }
}

customElements.define('pop-art', PopArt);
