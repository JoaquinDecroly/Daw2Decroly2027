import { Component, inject } from '@angular/core';
import { UserManager } from '../../services/user-manager';
import { Router, RouterLink } from '@angular/router';
import { UserCard } from '../../components/user-card/user-card';
import { HttpService } from '../../services/http-service';

@Component({
  imports: [UserCard, RouterLink],
  selector: 'app-lista-usuarios',
  styleUrl: './lista-usuarios.css',
  templateUrl: './lista-usuarios.html',
})
export class ListaUsuarios {
  private userManager = inject(UserManager);

  private users = inject(HttpService);

  private httpClient = inject(HttpService);

  private router = inject(Router);

  obtenerUsuarios() {
    return this.userManager.usuarios;
  }

  aFavoritos(id: number) {
    const user = this.userManager.obtenerUsuario(id);

    if (!user) {
      return;
    }

    if (user.favorito) {
      this.userManager.eliminarFavorito(id);
    } else {
      this.userManager.anadirFavorito(id);
    }
  }

  eliminarUsuario(id: number) {
    this.userManager.eliminarUsuario(id);
    this.httpClient.deleteUser(id).subscribe({
      next: (response)=> {
        alert("Usuario eliminado correctamente: " + response._id);
      },
      error: (error)=> {
        console.log(error);
      }
    });
  }

  editarUsuario(id: number) {
    this.router.navigate(['/usuarios/editar', id]);
  }

  verDetalle(id: number){
    this.router.navigate(['/usuarios/detalle', id]);
  }

  
}
