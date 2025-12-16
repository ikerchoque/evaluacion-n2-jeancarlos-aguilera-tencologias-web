import { Routes } from '@angular/router';
import { EstudianteCrear } from './componentes/estudiante-crear/estudiante-crear';
import { EstablecimientoCrearComponent } from './componentes/establecimiento-crear/establecimiento-crear.component';
import { EstablecimientoListarComponent } from './componentes/establecimiento-listar/establecimiento-listar.component';

export const routes: Routes = [
  { path: '', component: EstudianteCrear },
  { path: 'establecimiento/crear', component: EstablecimientoCrearComponent },
  { path: 'establecimiento/listar', component: EstablecimientoListarComponent }
];
