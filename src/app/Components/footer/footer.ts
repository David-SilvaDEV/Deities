import { Component } from '@angular/core';
import { Reveal } from '../../Directives/reveal';
import { RouterLink } from '@angular/router';
import { CONTACTO } from '../../data/contacto';

@Component({
  selector: 'app-footer',
  imports: [Reveal, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly contacto = CONTACTO;
}
