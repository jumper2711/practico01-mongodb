import * as service from '../services/superheroesService.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroes, renderizarMensaje } from '../views/responseView.mjs';

export async function obtenerTodosController(req, res) {
  const superheroes = await service.obtenerTodos();
  res.send(renderizarListaSuperheroes(superheroes));
}

export async function obtenerPorIdController(req, res) {
  try {
    const superheroe = await service.obtenerPorId(req.params.id);
    if (superheroe) {
      res.send(renderizarSuperheroe(superheroe));
    } else {
      res.status(404).send(renderizarMensaje('Superhéroe no encontrado'));
    }
  } catch (error) {
    res.status(400).send(renderizarMensaje('ID inválido'));
  }
}

export async function crearSuperheroController(req, res) {
  try {
    const superheroe = await service.crearSuperheroe(req.body);
    res.status(201).send(renderizarSuperheroe(superheroe));
  } catch (error) {
    res.status(400).send(renderizarMensaje(error.message));
  }
}

export async function actualizarSuperheroController(req, res) {
  try {
    const superheroe = await service.actualizarSuperheroe(req.params.id, req.body);
    if (superheroe) {
      res.send(renderizarSuperheroe(superheroe));
    } else {
      res.status(404).send(renderizarMensaje('Superhéroe no encontrado'));
    }
  } catch (error) {
    res.status(400).send(renderizarMensaje('ID inválido'));
  }
}

export async function eliminarSuperheroController(req, res) {
  try {
    const superheroe = await service.eliminarSuperheroe(req.params.id);
    if (superheroe) {
      res.send(renderizarMensaje('Superhéroe eliminado con éxito'));
    } else {
      res.status(404).send(renderizarMensaje('Superhéroe no encontrado'));
    }
  } catch (error) {
    res.status(400).send(renderizarMensaje('ID inválido'));
  }
}