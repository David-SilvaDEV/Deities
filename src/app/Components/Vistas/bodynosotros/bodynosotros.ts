import { Component, inject } from '@angular/core';
import { Reveal } from '../../../Directives/reveal';
import { TemaService } from '../../../Services/tema';

@Component({
  standalone: true,
  selector: 'app-bodynosotros',
  imports: [Reveal],
  templateUrl: './bodynosotros.html',
  styleUrl: './bodynosotros.css',
})
export class Bodynosotros {
  readonly tema = inject(TemaService);

}
