import { Component, computed, inject, input } from '@angular/core';
import { PlayerService } from '../../Services/player';
import { TRACKS, Track, coverLarge, coverSmall, spotifyUrl } from '../../data/tracks';

@Component({
  selector: 'app-music-card',
  templateUrl: './music-card.html',
  styleUrl: './music-card.css',
})
export class MusicCard {
  readonly track = input.required<Track>();
  readonly queue = input<readonly Track[]>(TRACKS);
  readonly player = inject(PlayerService);
  readonly selected = computed(() => this.player.current()?.id === this.track().id);
  readonly small = computed(() => coverSmall(this.track()));
  readonly large = computed(() => coverLarge(this.track()));
  readonly url = computed(() => spotifyUrl(this.track()));
}
