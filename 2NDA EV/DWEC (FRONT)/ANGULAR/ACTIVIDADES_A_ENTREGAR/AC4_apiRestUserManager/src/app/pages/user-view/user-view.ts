import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { IUsuario } from '../../interfaces/iusuario.interfaces';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserManager } from '../../services/user-manager';

@Component({
  imports: [RouterLink],
  selector: 'app-user-view',
  styleUrl: './user-view.css',
  templateUrl: './user-view.html',
})
export class UserView {
   private route = inject(ActivatedRoute);
  private router = inject(Router);

  userManager = inject(UserManager);

  usuario?: IUsuario;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.usuario = this.userManager.obtenerUsuario(id);

    if (!this.usuario) {
      this.router.navigate(['/usuarios']);
    }
  }

  editarUsuario() {
    if (this.usuario) {
      this.router.navigate(['/usuarios/editar', this.usuario.id]);
    }
  }

  eliminarUsuario() {
    if (this.usuario) {
      this.userManager.eliminarUsuario(this.usuario.id);
      this.router.navigate(['/usuarios']);
    }
  }

  cambiarFavorito() {
    if (!this.usuario) {
      return;
    }

    if (this.usuario.favorito) {
      this.userManager.eliminarFavorito(this.usuario.id);
    } else {
      this.userManager.anadirFavorito(this.usuario.id);
    }
  }
}
