import { ICONOS } from './redes';

export interface Foto {
  /** Archivo dentro de assets/Media/Img/perfiles/. */
  archivo: string;
  ancho: number;
  alto: number;
  /** Qué se ve en la foto, para quien no puede verla. */
  alt: string;
  /** Dónde está la cara, de izquierda a derecha, para no cortarla en el celular. Sin esto, al centro. */
  foco?: string;
}

export interface Red {
  nombre: keyof typeof ICONOS;
  url: string;
}

export interface Artista {
  /** Dirección de su página: /artistas/<slug>. */
  slug: string;
  nombre: string;
  oficio: string;
  retrato: Foto;
  /** Un texto por párrafo. */
  historia: readonly string[];
  /** Collage detrás de las canciones; lo ideal son 4, horizontales. */
  fotosMusica: readonly Foto[];
  /** Collage debajo de la música; horizontales y en número par. */
  fotos: readonly Foto[];
  redes: readonly Red[];
}

/**
 * Artistas del inicio; cada uno tiene su página.
 * Lo que esté vacío no sale en la web publicada; en desarrollo se marca como pendiente.
 */
export const ARTISTAS: readonly Artista[] = [
  {
    slug: 'dael-santos',
    nombre: 'Dael Santos',
    oficio: 'R&B, soul y urbano',
    retrato: { archivo: 'dael-santos.webp', ancho: 621, alto: 616, alt: 'Retrato de Dael Santos' },
    historia: [],
    fotosMusica: [],
    fotos: [],
    redes: [
      { nombre: 'Spotify', url: 'https://open.spotify.com/artist/5zO32iS3BGT5PFtAun3nEK' },
      { nombre: 'YouTube', url: 'https://www.youtube.com/@DaelSantosMusic' },
    ],
  },
  {
    slug: 'vimok',
    nombre: 'Vimok',
    oficio: 'Productor',
    retrato: { archivo: 'vimok.webp', ancho: 900, alto: 900, alt: 'Retrato de Vimok', foco: '6%' },
    historia: [],
    fotosMusica: [],
    fotos: [],
    redes: [],
  },
];

export const fotoUrl = (foto: Foto) => `./assets/Media/Img/perfiles/${foto.archivo}`;
