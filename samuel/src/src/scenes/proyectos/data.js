// Proyectos colgados en la galería. Las portadas están en src/assets/proyectos/ (4:3).
// Para añadir uno: su portada en esa carpeta, su import aquí y una entrada en PROJECTS.
import plantaLibre from '../../assets/proyectos/planta-libre.jpg';
import dominium from '../../assets/proyectos/dominium.jpg';
import hexopolis from '../../assets/proyectos/hexopolis.jpg';
import minemergematic from '../../assets/proyectos/minemergematic.jpg';
import bills from '../../assets/proyectos/bills-must-be-paid.jpg';
import j2048 from '../../assets/proyectos/2048.jpg';
import apuntes from '../../assets/proyectos/apuntes.jpg';

export const PROJECTS = [
  { id: 'planta-libre', name: 'Planta Libre', short: 'Planta', kind: 'Herramienta · Editor de planos 3D', col: '#2E5BFF', cover: plantaLibre,
    url: 'https://herramientas.nunezsouto.com/planta-libre/',
    desc: 'Dibuja tu piso a escala, amuéblalo con más de 40 muebles y recórrelo por dentro en 3D. Funciona en el navegador, sin cuentas.' },
  { id: 'dominium', name: 'Dominium', short: 'Dominium', kind: 'Juego · Estrategia online', col: '#B4382C', cover: dominium,
    url: 'https://juegos.nunezsouto.com/dominium/',
    desc: 'Conquista el mundo por turnos con dados, cartas y alianzas. Salas online con amigos o bots de 4 niveles.' },
  { id: 'hexopolis', name: 'Hexópolis', short: 'Hexópolis', kind: 'Juego · Estrategia online', col: '#B97A1F', cover: hexopolis,
    url: 'https://juegos.nunezsouto.com/hexopolis/',
    desc: 'Coloniza una isla que cambia en cada partida. Comercia, construye y gana a tus amigos o a los bots.' },
  { id: 'minemergematic', name: 'MineMergeMatic', short: 'Mine', kind: 'Juego · Idle de fusión', col: '#2F6E5A', cover: minemergematic,
    url: 'https://juegos.nunezsouto.com/minemergematic/',
    desc: 'Mina, fusiona y automatiza tu cueva hasta encontrar el legendario Galactium.' },
  { id: 'bills-must-be-paid', name: 'Bills Must Be Paid', short: 'Bills', kind: 'Juego · Arcade', col: '#C2577A', cover: bills,
    url: 'https://juegos.nunezsouto.com/bills-must-be-paid/',
    desc: 'Rompe cerditos hucha a martillazos para pagar todas tus facturas antes de que te ahoguen.' },
  { id: '2048', name: '2048', short: '2048', kind: 'Juego · Puzle con IA', col: '#E0A526', cover: j2048,
    url: 'https://juegos.nunezsouto.com/2048/',
    desc: 'Une fichas iguales hasta llegar a 2048 y entrena a un bot que aprende a jugar solo.' },
  { id: 'apuntes', name: 'Webs de apuntes', short: 'Apuntes', kind: 'Estudio · Preparadores de examen', col: '#127A5B', cover: apuntes,
    url: 'https://apuntes.nunezsouto.com/',
    desc: 'Una web por asignatura de la carrera: temario con diapositivas, cientos de preguntas tipo test con ayuda, simulacros y glosario.' },
];
