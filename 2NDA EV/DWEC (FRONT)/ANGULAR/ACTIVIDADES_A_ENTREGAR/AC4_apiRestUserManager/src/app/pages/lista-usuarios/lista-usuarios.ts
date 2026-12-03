import { Component, inject } from '@angular/core';
import { UserManager } from '../../services/user-manager';
import { Router, RouterLink } from '@angular/router';
import { UserCard } from '../../components/user-card/user-card';
import { FetchService } from '../../services/fetch-service';

@Component({
  imports: [UserCard, RouterLink],
  selector: 'app-lista-usuarios',
  styleUrl: './lista-usuarios.css',
  templateUrl: './lista-usuarios.html',
})
export class ListaUsuarios {
  userManager = inject(UserManager);

  private users = inject(FetchService);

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
  }

  editarUsuario(id: number) {
    this.router.navigate(['/usuarios/editar', id]);
  }

  verDetalle(id: number){
    this.router.navigate(['/usuarios/detalle', id]);
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    // this.users.fetchUsers() = this.userManager.usuarios;
    this.users.fetch().then((usuarios)=> {
      console.log('Usuarios recibidas:', usuarios);
      console.log('Lista del servicio:', this.userManager.usuarios);
    });
  }
}
