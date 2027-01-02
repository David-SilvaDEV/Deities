import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../Directives/reveal';
import { ARTISTAS, fotoUrl } from '../../data/artistas';

@Component({
  selector: 'app-artis',
  imports: [Reveal, RouterLink],
  templateUrl: './artis.html',
  styleUrl: './artis.css',
})
export class Artis {
  readonly artistas = ARTISTAS;
  readonly fotoUrl = fotoUrl;
}
