import { Routes } from '@angular/router';
import { Body } from './Components/body/body';
import { Bodymusic } from './Components/Vistas/bodymusic/bodymusic';
import { Bodynosotros } from './Components/Vistas/bodynosotros/bodynosotros';
import { Bodycontacto } from './Components/Vistas/bodycontacto/bodycontacto';

export const routes: Routes = [
  { path: '', component: Body, title: 'Deities' },
  { path: 'music', component: Bodymusic, title: 'Música | Deities' },
  { path: 'nosotros', component: Bodynosotros, title: 'Nosotros | Deities' },
  { path: 'contacto', component: Bodycontacto, title: 'Contacto | Deities' },
  { path: '**', redirectTo: '' },
];
