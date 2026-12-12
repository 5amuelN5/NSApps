/* Fotos de cabecera (Unsplash), optimizadas en /photos en dos tamaños: 2000 y 1100 px de ancho.
 * Formato: { src: '/photos/x', alt, pos: 'object-position', by?: 'Autor', page?: 'https://unsplash.com/photos/ID' }
 * Sin autor, el crédito dice solo «Foto: Unsplash». Si una entrada es null, la cabecera queda sin foto. */
window.NS_PHOTOS = {
  home: { src: '/photos/home', alt: 'Rascacielos iluminados de noche junto a un río y una autopista con estelas de luz', pos: 'center 62%' },
  herramientas: { src: '/photos/herramientas', alt: 'Lápiz y escalímetro sobre un plano técnico', pos: 'center 40%' },
  juegos: { src: '/photos/juegos', alt: 'Un caballo negro y uno blanco frente a frente sobre un tablero de ajedrez', pos: 'center 62%' },
  apuntes: { src: '/photos/apuntes', alt: 'Estanterías de madera llenas de libros', pos: 'center 45%' },
};
