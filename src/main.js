
import './style.css';
import './pages/pop-art.js';

const app = document.querySelector('#app');

if (!app) {
  throw new Error('No se encontró el elemento #app');
}

app.innerHTML = '<pop-art></pop-art>';
