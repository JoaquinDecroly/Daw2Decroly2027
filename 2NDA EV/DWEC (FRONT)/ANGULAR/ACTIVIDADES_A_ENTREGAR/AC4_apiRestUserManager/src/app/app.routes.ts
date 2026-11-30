import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { ListaUsuarios } from './pages/lista-usuarios/lista-usuarios';
import { ListaUsuariosFavoritos } from './pages/lista-usuarios-favoritos/lista-usuarios-favoritos';
import { PaginaNoEncontrada } from './pages/pagina-no-encontrada/pagina-no-encontrada';
import { FormCliente } from './components/form-cliente/form-cliente';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    { path: 'inicio', component: Inicio},
    { path: 'usuarios', component: ListaUsuarios },
    { path: 'usuarios/crear', component: FormCliente },
    { path: 'usuarios/editar/:id', component: FormCliente },    
    { path: 'favoritos', component: ListaUsuariosFavoritos},
    { path: '**', component: PaginaNoEncontrada }
];
