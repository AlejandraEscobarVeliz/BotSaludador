import { saludar, saludarPorNombre, saludarPorHora, saludarPorGenero, saludarPorEdad, saludarCompleto } from './saludador.js';

// ============================================================
// COMMIT 1: test: saludar con 'hola'
// ============================================================
describe('Saludar con hola', () => {
  it('deberia retornar hola', () => {
    expect(saludar()).toEqual('hola');
  });
});

// ============================================================
// COMMIT 2: test: saludar por nombre
// ============================================================
describe('Saludar por nombre', () => {
  it('deberia saludar con el nombre dado', () => {
    expect(saludarPorNombre('Carlos')).toEqual('hola Carlos');
  });

  it('deberia saludar con otro nombre', () => {
    expect(saludarPorNombre('Maria')).toEqual('hola Maria');
  });
});