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

// ============================================================
// COMMIT 4: test: saludar por genero
// ============================================================
describe('Saludar por genero', () => {
  it('deberia saludar con Sr. si es masculino', () => {
    expect(saludarPorGenero('Carlos', 'masculino')).toEqual('hola Sr. Carlos');
  });

  it('deberia saludar con Sra. si es femenino', () => {
    expect(saludarPorGenero('Maria', 'femenino')).toEqual('hola Sra. Maria');
  });

  it('deberia saludar sin tratamiento si el genero es otro', () => {
    expect(saludarPorGenero('Alex', 'otro')).toEqual('hola Alex');
  });
});

// ============================================================
// COMMIT 5: test: saludar por edad
// ============================================================
describe('Saludar por edad', () => {
  it('deberia usar Sr. si es masculino y mayor de 30', () => {
    expect(saludarPorEdad('Carlos', 'masculino', 35)).toEqual('hola Sr. Carlos');
  });

  it('deberia usar Sra. si es femenino y mayor de 30', () => {
    expect(saludarPorEdad('Maria', 'femenino', 40)).toEqual('hola Sra. Maria');
  });

  it('deberia no usar tratamiento si tiene 30 o menos', () => {
    expect(saludarPorEdad('Juan', 'masculino', 25)).toEqual('hola Juan');
  });

  it('deberia no usar tratamiento si tiene exactamente 30', () => {
    expect(saludarPorEdad('Ana', 'femenino', 30)).toEqual('hola Ana');
  });
});
