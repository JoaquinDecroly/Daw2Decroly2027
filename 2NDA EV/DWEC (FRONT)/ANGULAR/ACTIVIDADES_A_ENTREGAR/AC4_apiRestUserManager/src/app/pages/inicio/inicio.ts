
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserManager } from '../../services/user-manager';
import { UserCard } from '../../components/user-card/user-card';

@Component({
  imports: [RouterLink, UserCard],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  userManager = inject(UserManager);

  private router = inject(Router);

  // totalFavoritos() {
  //   return this.userManager.usuarios.filter(u => u.favorito).length;
  // }

  // ultimosAnadidos() {
  //   return this.userManager.usuarios.slice(-3).reverse();
  // }

  aFavoritos(id: number) {
    const usuario = this.userManager.obtenerUsuario(id);

    if (!usuario) {
      return;
    }

    if (usuario.favorito) {
      this.userManager.eliminarFavorito(id);
    } else {
      this.userManager.anadirFavorito(id);
    }
  }

  eliminarUsuario(id: number) {
    this.userManager.eliminarUsuario(id);
  }

  editarUsuario(id: number) {
    this.router.navigate(['/usuarios/editar', id]);
  }

  verDetalle(id: number) {
    this.router.navigate(['/usuarios/detalle', id])
  }

}
