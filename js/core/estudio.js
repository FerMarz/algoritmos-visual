// ==========================================================================
// estudio.js — Seguimiento de ejercicios estudiados / dominados en localStorage
// ==========================================================================

const CLAVE_ESTUDIO = "daa_visual_estudiados";

export function obtenerEstudiados() {
  try {
    const crudo = window.localStorage.getItem(CLAVE_ESTUDIO);
    if (!crudo) return new Set();
    const lista = JSON.parse(crudo);
    return Array.isArray(lista) ? new Set(lista.filter((x) => typeof x === "string")) : new Set();
  } catch (_error) {
    return new Set();
  }
}

function guardarEstudiados(conjunto) {
  try {
    window.localStorage.setItem(CLAVE_ESTUDIO, JSON.stringify([...conjunto]));
  } catch (_error) {
    // Ignorar en modos privados estrictos
  }
}

export function estaEstudiado(idEjercicio) {
  return obtenerEstudiados().has(idEjercicio);
}

export function alternarEstudiado(idEjercicio) {
  const conjunto = obtenerEstudiados();
  if (conjunto.has(idEjercicio)) {
    conjunto.delete(idEjercicio);
  } else {
    conjunto.add(idEjercicio);
  }
  guardarEstudiados(conjunto);
  return conjunto.has(idEjercicio);
}

export function contarEstudiados(ejercicios) {
  const conjunto = obtenerEstudiados();
  return ejercicios.reduce((acc, ej) => acc + (conjunto.has(ej.id) ? 1 : 0), 0);
}
