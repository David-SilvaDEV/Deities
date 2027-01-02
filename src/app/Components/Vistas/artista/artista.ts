import { Component, DestroyRef, ElementRef, afterNextRender, inject, isDevMode, signal, viewChildren } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Reveal } from '../../../Directives/reveal';
import { PlayerService } from '../../../Services/player';
import { Artista, fotoUrl } from '../../../data/artistas';
import { ICONOS } from '../../../data/redes';
import { TRACKS } from '../../../data/tracks';
import { MusicCard } from '../../music-card/music-card';

@Component({
  selector: 'app-pagina-artista',
  imports: [Reveal, RouterLink, MusicCard],
  templateUrl: './artista.html',
  styleUrl: './artista.css',
})
export class PaginaArtista {
  /** Cada artista tiene su propia ruta (ver app.routes.ts), así que no cambia mientras la página vive. */
  readonly artista: Artista = inject(ActivatedRoute).snapshot.data['artista'];
  readonly canciones = TRACKS.filter((track) => track.artist.includes(this.artista.nombre));
  /** Fotos detrás de la música. Mientras no haya oficiales, el retrato. */
  readonly fondo = this.artista.fotos.length ? this.artista.fotos : [this.artista.retrato];
  readonly activa = signal(0);
  private readonly tramos = viewChildren<ElementRef<HTMLElement>>('tramo');
  readonly player = inject(PlayerService);
  readonly fotoUrl = fotoUrl;
  readonly iconos = ICONOS;
  readonly tieneInstagram = this.artista.redes.some((red) => red.nombre === 'Instagram');
  /** Marca lo que falta; nunca se ve en la web publicada. */
  readonly pendientes = isDevMode();

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (this.fondo.length < 2 || typeof IntersectionObserver === 'undefined') return;
      const tramos = this.tramos().map((tramo) => tramo.nativeElement);
      // Cuenta el tramo que cruza la mitad de la pantalla.
      const observer = new IntersectionObserver(
        (entries) => {
          const actual = entries.find((entry) => entry.isIntersecting);
          if (actual) this.activa.set(tramos.indexOf(actual.target as HTMLElement));
        },
        { rootMargin: '-50% 0px' },
      );
      tramos.forEach((tramo) => observer.observe(tramo));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
