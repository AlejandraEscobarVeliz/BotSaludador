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

// ============================================================
// COMMIT 3: test: saludar de acuerdo a la hora
// ============================================================
describe('Saludar por hora', () => {
  it('deberia decir buenos dias entre las 6 y 11', () => {
    expect(saludarPorHora(8)).toEqual('buenos dias');
  });

  it('deberia decir buenas tardes entre las 12 y 18', () => {
    expect(saludarPorHora(15)).toEqual('buenas tardes');
  });

  it('deberia decir buenas noches despues de las 19', () => {
    expect(saludarPorHora(21)).toEqual('buenas noches');
  });

  it('deberia decir buenas noches antes de las 6', () => {
    expect(saludarPorHora(3)).toEqual('buenas noches');
  });
});