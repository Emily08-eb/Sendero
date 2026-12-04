import { Sendero } from '../modelos/sendero';

export const SENDEROS: Sendero[] = [
  { id: '1', nombre: 'Laguna del Cóndor', region: 'Páramo Alto', distanciaKm: 8.5, dificultad: 'media', descripcion: 'Recorrido de montaña con paisajes de páramo y una laguna al final.', duracion: '4 horas' },
  { id: '2', nombre: 'Camino de los Robles', region: 'Bosque Andino', distanciaKm: 4.2, dificultad: 'baja', descripcion: 'Camino tranquilo entre árboles nativos, ideal para principiantes.', duracion: '2 horas' },
  { id: '3', nombre: 'Cumbre del Viento', region: 'Cordillera', distanciaKm: 12, dificultad: 'alta', descripcion: 'Ascenso exigente que requiere experiencia y buena preparación.', duracion: '7 horas' },
  { id: '4', nombre: 'Cascada Escondida', region: 'Valle Verde', distanciaKm: 6.1, dificultad: 'media', descripcion: 'Ruta que atraviesa el bosque hasta llegar a una cascada natural.', duracion: '3 horas' }
];
