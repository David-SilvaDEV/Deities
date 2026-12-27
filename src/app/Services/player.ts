import { Injectable, signal } from '@angular/core';
import { Track } from '../data/tracks';

/** Canción abierta en el reproductor. Spotify solo se carga cuando alguien elige una. */
@Injectable({ providedIn: 'root' })
export class PlayerService {
  readonly current = signal<Track | null>(null);

  play(track: Track) {
    this.current.set(track);
  }

  close() {
    this.current.set(null);
  }
}
