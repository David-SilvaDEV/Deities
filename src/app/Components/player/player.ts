import { Component, computed, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { PlayerService } from '../../Services/player';
import { spotifyEmbed } from '../../data/tracks';

@Component({
  selector: 'app-player',
  templateUrl: './player.html',
  styleUrl: './player.css',
})
export class Player {
  readonly player = inject(PlayerService);
  private readonly sanitizer = inject(DomSanitizer);

  /** La dirección sale solo de nuestra lista de canciones, nunca de lo que escriba un visitante. */
  readonly src = computed(() => {
    const track = this.player.current();
    return track && this.sanitizer.bypassSecurityTrustResourceUrl(spotifyEmbed(track));
  });
}
