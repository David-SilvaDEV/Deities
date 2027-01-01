import { Component } from '@angular/core';
import { Reveal } from '../../Directives/reveal';

@Component({
  selector: 'app-artis',
  imports: [Reveal],
  templateUrl: './artis.html',
  styleUrl: './artis.css',
})
export class Artis {
  readonly artistas = [
    { nombre: 'Dael Santos', oficio: 'R&B, soul y urbano', foto: 'dael-santos.webp', ancho: 621, alto: 616 },
    { nombre: 'Vimok', oficio: 'Productor', foto: 'vimok.webp', ancho: 900, alto: 900 },
  ];
}
