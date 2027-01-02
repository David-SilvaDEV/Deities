import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, isDevMode } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Reveal } from '../../../Directives/reveal';
import { PlayerService } from '../../../Services/player';
import { Artista, fotoUrl } from '../../../data/artistas';
import { ICONOS } from '../../../data/redes';
import { TRACKS } from '../../../data/tracks';
import { MusicCard } from '../../music-card/music-card';

@Component({
  selector: 'app-pagina-artista',
  imports: [NgTemplateOutlet, Reveal, RouterLink, MusicCard],
  templateUrl: './artista.html',
  styleUrl: './artista.css',
})
export class PaginaArtista {
  /** Cada artista tiene su propia ruta (ver app.routes.ts), así que no cambia mientras la página vive. */
  readonly artista: Artista = inject(ActivatedRoute).snapshot.data['artista'];
  readonly canciones = TRACKS.filter((track) => track.artist.includes(this.artista.nombre));
  readonly player = inject(PlayerService);
  readonly fotoUrl = fotoUrl;
  readonly iconos = ICONOS;
  readonly tieneInstagram = this.artista.redes.some((red) => red.nombre === 'Instagram');
  /** Marca lo que falta; nunca se ve en la web publicada. */
  readonly pendientes = isDevMode();
}
