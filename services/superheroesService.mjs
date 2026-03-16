import * as repository from '../repository/superheroesRepository.mjs';

export async function obtenerTodos() {
  return await repository.obtenerTodos();
}

export async function obtenerPorId(id) {
  return await repository.obtenerPorId(id);
}

export async function crearSuperheroe(data) {
  return await repository.crear(data);
}

export async function actualizarSuperheroe(id, data) {
  return await repository.actualizar(id, data);
}

export async function eliminarSuperheroe(id) {
  return await repository.eliminar(id);
}