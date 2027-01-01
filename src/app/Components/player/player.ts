import { Component, DestroyRef, ElementRef, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { PlayerService } from '../../Services/player';
import { Track, spotifyUrl } from '../../data/tracks';
import { Engine, EngineEvents, PlaybackState, spotifyEngine, youtubeEngine } from './engines';

const STOPPED: PlaybackState = { playing: false, position: 0, duration: 0 };

@Component({
  selector: 'app-player',
  templateUrl: './player.html',
  styleUrl: './player.css',
})
export class Player {
  readonly player = inject(PlayerService);
  readonly state = signal(STOPPED);
  readonly failed = signal(false);
  readonly url = spotifyUrl;

  private readonly media = viewChild<ElementRef<HTMLElement>>('media');
  private engine: Engine | null = null;
  private source: 'youtube' | 'spotify' | null = null;
  private errors = 0;

  private readonly events: EngineEvents = {
    state: (state) => {
      if (state.playing) this.errors = 0;
      this.state.set(state);
    },
    ended: () => this.advance(),
    // Una canción que no carga se salta; si fallan todas, se detiene.
    failed: () => (++this.errors < this.player.queue().length ? this.advance() : this.failed.set(true)),
  };

  constructor() {
    effect(() => {
      const track = this.player.current();
      const media = this.media()?.nativeElement;
      untracked(() => (track && media ? this.load(track, media) : this.stop()));
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  toggle() {
    if (this.state().playing) this.engine?.pause();
    else this.engine?.play();
  }

  seek(event: Event) {
    this.engine?.seek((event.target as HTMLInputElement).valueAsNumber);
  }

  skip(step: 'next' | 'previous') {
    this.errors = 0;
    this.player[step]();
  }

  clock(seconds: number) {
    const s = Math.floor(seconds);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  private advance() {
    // Con una sola canción en la lista no hay cambio que dispare la carga.
    const track = this.player.current();
    if (track && this.player.following() === track) this.engine?.load(track);
    else this.player.next();
  }

  private load(track: Track, media: HTMLElement) {
    this.state.set(STOPPED);
    this.failed.set(false);
    const source = track.youtube ? 'youtube' : 'spotify';
    if (this.engine && this.source === source) return this.engine.load(track);
    this.stop();
    const host = document.createElement('div');
    media.replaceChildren(host);
    this.source = source;
    this.engine = (source === 'youtube' ? youtubeEngine : spotifyEngine)(host, track, this.events);
  }

  private stop() {
    this.engine?.destroy();
    this.engine = null;
    this.source = null;
  }
}
