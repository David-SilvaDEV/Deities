import { ApplicationRef, Component, computed, inject, signal } from '@angular/core';
import { MusicCard } from '../music-card/music-card';
import { TRACKS } from '../../data/tracks';

const TODOS = 'Todos';

@Component({
  selector: 'app-music',
  imports: [MusicCard],
  templateUrl: './music.html',
  styleUrl: './music.css',
})
export class MusicComponent {
  private readonly app = inject(ApplicationRef);

  readonly filters = [TODOS, 'Dael Santos', 'Joyd', 'Draco Fusión'];
  readonly filter = signal(TODOS);
  readonly tracks = computed(() =>
    TRACKS.filter((track) => this.filter() === TODOS || track.artist.includes(this.filter())),
  );

  select(filter: string) {
    const update = () => {
      this.filter.set(filter);
      this.app.tick();
    };
    // Las portadas viajan a su nuevo lugar; sin soporte, el cambio es inmediato.
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(update);
    } else {
      update();
    }
  }
}
