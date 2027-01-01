import { Injectable, computed, signal } from '@angular/core';
import { TRACKS, Track } from '../data/tracks';

/** Cola de canciones del reproductor. El audio lo pone Spotify o YouTube (ver Components/player). */
@Injectable({ providedIn: 'root' })
export class PlayerService {
  readonly current = signal<Track | null>(null);
  readonly queue = signal<readonly Track[]>(TRACKS);
  readonly following = computed(() => this.neighbour(1));

  /** La cola es la lista que el visitante está viendo, para que siga sonando el mismo artista. */
  play(track: Track, queue: readonly Track[] = TRACKS) {
    this.queue.set(queue);
    this.current.set(track);
  }

  next() {
    this.current.set(this.neighbour(1));
  }

  previous() {
    this.current.set(this.neighbour(-1));
  }

  close() {
    this.current.set(null);
  }

  /** Al llegar al final vuelve a la primera, y al revés. */
  private neighbour(step: 1 | -1): Track | null {
    const track = this.current();
    const queue = this.queue();
    if (!track) return null;
    const index = queue.findIndex((t) => t.id === track.id);
    return queue[(index + step + queue.length) % queue.length];
  }
}
