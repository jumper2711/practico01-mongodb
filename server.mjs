import express from 'express';
import { connectDB } from './db.mjs';
import {
  obtenerTodosController,
  obtenerPorIdController,
  crearSuperheroController,
  actualizarSuperheroController,
  eliminarSuperheroController
} from './controllers/superheroesController.mjs';

const app = express();
const PORT = 3005;

app.use(express.json());

// Rutas
app.get('/superheroes', obtenerTodosController);
app.get('/superheroes/:id', obtenerPorIdController);
app.post('/superheroes', crearSuperheroController);
app.put('/superheroes/:id', actualizarSuperheroController);
app.delete('/superheroes/:id', eliminarSuperheroController);

// Conectar a MongoDB y levantar servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});