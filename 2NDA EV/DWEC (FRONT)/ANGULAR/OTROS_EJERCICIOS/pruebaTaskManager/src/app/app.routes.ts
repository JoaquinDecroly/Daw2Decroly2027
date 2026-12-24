import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Tareas } from './pages/tareas/tareas';
import { Detalle } from './pages/detalle/detalle';
import { Formulario } from './pages/formulario/formulario';
import { PaginaNoEncontrada } from './pages/pagina-no-encontrada/pagina-no-encontrada';

export const routes: Routes = [
    { path: '', component: Inicio },
    { path: 'tareas', component: Tareas },
    { path: 'tareas/crear', component: Formulario },
    { path: 'tareas/editar/:id', component: Formulario },
    { path: 'tareas/:id', component: Detalle },
    { path: '**', component: PaginaNoEncontrada }
];
