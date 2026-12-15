// Inversión: sala de forex. Por ahora solo la sala; los datos de la cartera (en porcentajes) llegarán después.
import { createSala } from './sala.js';

export async function create(ctx) {
  const room = await createSala(ctx);
  room.key = e => { if (e.key === 'Escape') ctx.go('inicio'); };
  return room;
}
