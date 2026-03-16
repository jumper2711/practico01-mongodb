import SuperHeroe from '../models/superheroe.mjs';

export async function obtenerTodos() {
  return await SuperHeroe.find();
}

export async function obtenerPorId(id) {
  return await SuperHeroe.findById(id);
}

export async function crear(data) {
  const superheroe = new SuperHeroe(data);
  return await superheroe.save();
}

export async function actualizar(id, data) {
  return await SuperHeroe.findByIdAndUpdate(id, data, { new: true });
}

export async function eliminar(id) {
  return await SuperHeroe.findByIdAndDelete(id);
}