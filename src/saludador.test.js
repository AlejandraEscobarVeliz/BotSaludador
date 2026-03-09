import { saludar, saludarPorNombre, saludarPorHora, saludarPorGenero, saludarPorEdad, saludarCompleto } from './saludador.js';

// ============================================================
// COMMIT 1: test: saludar con 'hola'
// ============================================================
describe('Saludar con hola', () => {
  it('deberia retornar hola', () => {
    expect(saludar()).toEqual('hola');
  });
});