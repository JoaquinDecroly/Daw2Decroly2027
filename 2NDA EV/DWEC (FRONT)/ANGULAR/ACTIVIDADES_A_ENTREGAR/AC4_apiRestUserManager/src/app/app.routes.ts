import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { ListaUsuarios } from './pages/lista-usuarios/lista-usuarios';
import { ListaUsuariosFavoritos } from './pages/lista-usuarios-favoritos/lista-usuarios-favoritos';
import { PaginaNoEncontrada } from './pages/pagina-no-encontrada/pagina-no-encontrada';
import { FormCliente } from './components/form-cliente/form-cliente';
import { UserView } from './pages/user-view/user-view';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    { path: 'inicio', component: Inicio},
    { path: 'usuarios', component: ListaUsuarios },
    { path: 'usuarios/crear', component: FormCliente },
    { path: 'usuarios/editar/:id', component: FormCliente }, 
    { path: 'usuarios/detalle/:id', component: UserView}, 
    { path: 'favoritos', component: ListaUsuariosFavoritos},
    { path: '**', component: PaginaNoEncontrada }
];
