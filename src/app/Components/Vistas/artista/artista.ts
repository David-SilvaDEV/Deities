import { Component, inject, isDevMode } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Reveal } from '../../../Directives/reveal';
import { PlayerService } from '../../../Services/player';
import { ARTISTAS, Artista, fotoUrl } from '../../../data/artistas';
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
  readonly siguiente = ARTISTAS[(ARTISTAS.indexOf(this.artista) + 1) % ARTISTAS.length];
  readonly canciones = TRACKS.filter((track) => track.artist.includes(this.artista.nombre));
  readonly player = inject(PlayerService);
  readonly fotoUrl = fotoUrl;
  /** Marca lo que falta; nunca se ve en la web publicada. */
  readonly pendientes = isDevMode();
}
