import { Component } from '@angular/core';
import { Reveal } from '../../../Directives/reveal';
import { MusicComponent } from '../../music/music';

@Component({
  selector: 'app-bodymusic',
  imports: [Reveal, MusicComponent],
  templateUrl: './bodymusic.html',
  styleUrl: './bodymusic.css',
})
export class Bodymusic {}
