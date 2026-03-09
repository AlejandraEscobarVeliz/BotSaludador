import { saludarCompleto } from './saludador.js';

const nombreInput = document.querySelector('#nombre-input');
const generoSelect = document.querySelector('#genero-select');
const edadInput = document.querySelector('#edad-input');
const idiomaSelect = document.querySelector('#idioma-select');
const button = document.querySelector('#saludar-button');
const div = document.querySelector('#resultado-div');

button.addEventListener('click', () => {
  const nombre = nombreInput.value.trim() || 'amigo';
  const genero = generoSelect.value;
  const edad = Number.parseInt(edadInput.value) || 0;
  const idioma = idiomaSelect.value;

  const saludo = saludarCompleto(nombre, genero, edad, idioma);
  div.innerHTML = `<p>${saludo}</p>`;
});
