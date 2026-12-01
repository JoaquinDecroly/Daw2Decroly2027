import { Component, inject } from '@angular/core';
import { UserManager } from '../../services/user-manager';
import { Router, RouterLink } from '@angular/router';
import { UserCard } from '../../components/user-card/user-card';

@Component({
  imports: [UserCard, RouterLink],
  selector: 'app-lista-usuarios-favoritos',
  styleUrl: './lista-usuarios-favoritos.css',
  templateUrl: './lista-usuarios-favoritos.html',
})
export class ListaUsuariosFavoritos {

  userManager = inject(UserManager);

  private router = inject(Router);

  obtenerUsuariosFavoritos(){
    return this.userManager.favoritos;
  }

  eliminarFavorito(id: number) {
    this.userManager.eliminarFavorito(id);
  }

  eliminarUsuario(id: number) {
    this.userManager.eliminarUsuario(id);
  }

  editarUsuario(id: number) {
    this.router.navigate(['/usuarios/editar', id]);
  }

  verDetalle(id: number){
    this.router.navigate(['/usuarios/detalle', id]);
  }

}
