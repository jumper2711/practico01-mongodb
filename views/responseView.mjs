export function renderizarSuperheroe(superheroe) {
  return JSON.stringify(superheroe, null, 2);
}

export function renderizarListaSuperheroes(superheroes) {
  return JSON.stringify(superheroes, null, 2);
}

export function renderizarMensaje(mensaje) {
  return JSON.stringify({ mensaje }, null, 2);
}