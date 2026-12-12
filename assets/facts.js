/* Datos curiosos de la portada: se muestra uno al azar en cada visita.
 * Cada dato: t = tema, f = texto. Solo datos contrastados. */
window.NS_FACTS = [
  { t: 'Espacio', f: 'Un día en Venus dura más que su año: tarda unos 243 días terrestres en girar sobre sí mismo y solo 225 en dar la vuelta al Sol.' },
  { t: 'Espacio', f: 'La luz del Sol tarda unos 8 minutos y 20 segundos en llegar a la Tierra. Si se apagara ahora, no te enterarías hasta dentro de ese tiempo.' },
  { t: 'Espacio', f: 'Plutón aún no ha completado ni una vuelta al Sol desde que se descubrió en 1930: su órbita dura unos 248 años.' },
  { t: 'Espacio', f: 'Australia es más ancha que la Luna: mide unos 4.000 km de este a oeste, y la Luna tiene unos 3.474 km de diámetro.' },
  { t: 'Espacio', f: 'Una cucharadita de materia de una estrella de neutrones pesaría miles de millones de toneladas en la Tierra.' },
  { t: 'Espacio', f: 'El ordenador que guio al Apolo 11 hasta la Luna tenía unos 4 KB de memoria de trabajo. Esta página ocupa bastante más.' },
  { t: 'Espacio', f: 'La Gran Muralla china no se ve a simple vista desde el espacio: es larguísima, pero demasiado estrecha.' },

  { t: 'Historia', f: 'Cleopatra vivió más cerca en el tiempo de la llegada del ser humano a la Luna que de la construcción de la Gran Pirámide de Guiza.' },
  { t: 'Historia', f: 'En Oxford ya se enseñaba hacia el año 1096, más de dos siglos antes de que los mexicas fundaran Tenochtitlan en 1325.' },
  { t: 'Historia', f: 'Los tiburones existían antes que los árboles: aparecieron hace unos 450 millones de años, y los primeros árboles, hace unos 385.' },
  { t: 'Historia', f: 'Se ha encontrado miel en tumbas del antiguo Egipto con miles de años de antigüedad que seguía siendo comestible.' },
  { t: 'Historia', f: 'Bluetooth se llama así por Harald «Diente Azul», un rey vikingo del siglo X que unificó Dinamarca. La tecnología quería unir dispositivos.' },
  { t: 'Historia', f: 'La palabra «robot» viene del checo «robota», trabajo forzado. La popularizó Karel Čapek en su obra de teatro R.U.R., de 1920.' },

  { t: 'Tecnología', f: 'El primer «bug» informático fue literal: en 1947 encontraron una polilla atascada en un relé del ordenador Harvard Mark II.' },
  { t: 'Tecnología', f: 'La primera página web se publicó en el CERN en 1991 y todavía se puede visitar en info.cern.ch.' },
  { t: 'Tecnología', f: 'Ray Tomlinson envió el primer correo electrónico entre dos ordenadores en 1971, y fue él quien eligió la @ para separar usuario y máquina.' },
  { t: 'Tecnología', f: 'Excel da por bueno el 29 de febrero de 1900, un día que nunca existió. Es un error heredado a propósito para ser compatible con Lotus 1-2-3.' },
  { t: 'Tecnología', f: 'La distribución QWERTY del teclado viene de las máquinas de escribir de la década de 1870, y la seguimos usando en el móvil.' },

  { t: 'Juegos', f: 'Nintendo se fundó en 1889, en Kioto, como fábrica de naipes hanafuda. Los videojuegos llegaron casi un siglo después.' },
  { t: 'Juegos', f: 'Tetris lo programó Alekséi Pázhitnov en 1984 en un ordenador de la Academia de Ciencias de la URSS.' },
  { t: 'Juegos', f: 'El juego 2048 lo creó Gabriele Cirulli en 2014, con 19 años, en un fin de semana. Lo tienes en la carpeta Juegos.' },
  { t: 'Juegos', f: 'Hay más partidas de ajedrez posibles (unas 10^120) que átomos en el universo observable (unos 10^80).' },
  { t: 'Juegos', f: 'La primera videoconsola doméstica fue la Magnavox Odyssey, de 1972. Para dar color a la imagen se pegaban láminas de plástico sobre la tele.' },

  { t: 'Naturaleza', f: 'Los pulpos tienen tres corazones y la sangre azul.' },
  { t: 'Naturaleza', f: 'Botánicamente, el plátano es una baya y la fresa no lo es.' },
  { t: 'Naturaleza', f: 'Las mariposas saborean con las patas: tienen receptores del gusto en ellas.' },
  { t: 'Naturaleza', f: 'Los wombats hacen cacas con forma de cubo, y es el único animal conocido que lo consigue.' },
  { t: 'Naturaleza', f: 'Un rayo puede alcanzar unos 30.000 °C, unas cinco veces más que la superficie del Sol.' },
  { t: 'Naturaleza', f: 'El corazón de una ballena azul pesa alrededor de 180 kilos.' },

  { t: 'Ciencia', f: 'La torre Eiffel puede crecer unos 15 centímetros en verano: el hierro se dilata con el calor.' },
  { t: 'Ciencia', f: 'Durante años se dijo que un papel no se podía doblar por la mitad más de 7 veces. En 2002, la estudiante Britney Gallivan lo dobló 12.' },

  { t: 'Economía', f: 'La regla del 80/20 nace de Vilfredo Pareto, que observó que en Italia alrededor del 80 % de la tierra pertenecía al 20 % de la población.' },
  { t: 'Economía', f: 'El diagrama de Gantt lleva el nombre de Henry Gantt, que lo popularizó hace más de cien años, en la década de 1910.' },
  { t: 'Economía', f: 'El Manifiesto Ágil lo firmaron 17 desarrolladores en 2001, en una estación de esquí de Utah. Cabe en una sola página.' },

  { t: 'Sostenibilidad', f: 'Fabricar aluminio a partir de latas recicladas ahorra alrededor del 95 % de la energía que hace falta para producirlo desde cero.' },
  { t: 'Sostenibilidad', f: 'Cerca del 75 % de todo el aluminio que se ha producido en la historia sigue en uso hoy, gracias a que se puede reciclar una y otra vez.' },
  { t: 'Sostenibilidad', f: 'Según la FAO, alrededor de un tercio de los alimentos que se producen en el mundo se pierde o se desperdicia.' },
  { t: 'Sostenibilidad', f: 'La definición más citada de desarrollo sostenible es de 1987, del Informe Brundtland: satisfacer las necesidades del presente sin comprometer las de las generaciones futuras.' },
  { t: 'Sostenibilidad', f: 'Los 17 Objetivos de Desarrollo Sostenible se aprobaron en 2015 y se concretan en 169 metas para 2030.' },
];
