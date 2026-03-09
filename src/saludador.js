// ============================================================
// FUNCIONALIDAD 1: Saludar con 'hola'
// ============================================================
function saludar() {
  return 'hola';
}

// ============================================================
// FUNCIONALIDAD 2: Saludar por nombre
// ============================================================
function saludarPorNombre(nombre) {
  return `hola ${nombre}`;
}

// ============================================================
// FUNCIONALIDAD 3: Saludar de acuerdo a la hora
// ============================================================
function saludarPorHora(hora) {
  if (hora >= 6 && hora < 12) {
    return 'buenos dias';
  } else if (hora >= 12 && hora < 19) {
    return 'buenas tardes';
  } else {
    return 'buenas noches';
  }
}

// ============================================================
// FUNCIONALIDAD 4: Saludar por genero
// ============================================================
function saludarPorGenero(nombre, genero) {
  if (genero === 'masculino') {
    return `hola Sr. ${nombre}`;
  } else if (genero === 'femenino') {
    return `hola Sra. ${nombre}`;
  } else {
    return `hola ${nombre}`;
  }
}

// ============================================================
// FUNCIONALIDAD 5: Saludar por edad (>30 usa Sr./Sra.)
// ============================================================
function saludarPorEdad(nombre, genero, edad) {
  if (edad > 30) {
    if (genero === 'masculino') {
      return `hola Sr. ${nombre}`;
    } else if (genero === 'femenino') {
      return `hola Sra. ${nombre}`;
    }
  }
  return `hola ${nombre}`;
}

// ============================================================
// FUNCIONALIDAD 6 y 7: Saludar en español e inglés
// ============================================================
function saludarCompleto(nombre, genero, edad, idioma, hora) {
  const horaActual = (hora !== undefined) ? hora : new Date().getHours();
  let saludo;
  let tratamiento = '';

  if (edad > 30) {
    if (genero === 'masculino') {
      tratamiento = idioma === 'ingles' ? 'Mr. ' : 'Sr. ';
    } else if (genero === 'femenino') {
      tratamiento = idioma === 'ingles' ? 'Mrs. ' : 'Sra. ';
    }
  }

  if (idioma === 'ingles') {
    if (horaActual >= 6 && horaActual < 12) {
      saludo = 'Good morning';
    } else if (horaActual >= 12 && horaActual < 19) {
      saludo = 'Good afternoon';
    } else {
      saludo = 'Good evening';
    }
  } else {
    if (horaActual >= 6 && horaActual < 12) {
      saludo = 'Buenos dias';
    } else if (horaActual >= 12 && horaActual < 19) {
      saludo = 'Buenas tardes';
    } else {
      saludo = 'Buenas noches';
    }
  }

  return `${saludo} ${tratamiento}${nombre}`;
}

export { saludar, saludarPorNombre, saludarPorHora, saludarPorGenero, saludarPorEdad, saludarCompleto };