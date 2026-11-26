import { Pelicula } from '../modelos/pelicula';

// Datos locales. No hay base de datos ni API externa.
// Los pósters viven en public/posters y el servidor los entrega como archivos estáticos.
export const PELICULAS: readonly Pelicula[] = [
  {
    id: 1,
    titulo: 'Interstellar',
    genero: 'Ciencia ficción',
    descripcion:
      'Un grupo de exploradores viaja más allá de Saturno para encontrar un mundo habitable antes de que la Tierra deje de serlo.',
    poster: 'posters/interstellar.svg',
    anio: 2014,
    director: 'Christopher Nolan',
    duracion: '169 min',
  },
  {
    id: 2,
    titulo: 'El padrino',
    genero: 'Drama',
    descripcion:
      'La familia Corleone defiende su imperio mientras el hijo menor hereda un poder que no quería.',
    poster: 'posters/padrino.svg',
    anio: 1972,
    director: 'Francis Ford Coppola',
    duracion: '175 min',
  },
  {
    id: 3,
    titulo: 'Parásitos',
    genero: 'Suspenso',
    descripcion:
      'Una familia sin recursos se infiltra en la casa de una familia rica y el plan se les va de las manos.',
    poster: 'posters/parasitos.svg',
    anio: 2019,
    director: 'Bong Joon-ho',
    duracion: '132 min',
  },
  {
    id: 4,
    titulo: 'El viaje de Chihiro',
    genero: 'Animación',
    descripcion:
      'Una niña entra en el mundo de los espíritus para rescatar a sus padres y encontrar el camino de vuelta.',
    poster: 'posters/chihiro.svg',
    anio: 2001,
    director: 'Hayao Miyazaki',
    duracion: '125 min',
  },
  {
    id: 5,
    titulo: 'Whiplash',
    genero: 'Drama',
    descripcion:
      'Un baterista obsesionado soporta a un profesor brutal que exige la perfección a cualquier precio.',
    poster: 'posters/whiplash.svg',
    anio: 2014,
    director: 'Damien Chazelle',
    duracion: '107 min',
  },
  {
    id: 6,
    titulo: 'Dune',
    genero: 'Ciencia ficción',
    descripcion:
      'El heredero de un planeta desértico se enfrenta a intrigas, gigantes de arena y un destino que lo supera.',
    poster: 'posters/dune.svg',
    anio: 2021,
    director: 'Denis Villeneuve',
    duracion: '155 min',
  },
];
