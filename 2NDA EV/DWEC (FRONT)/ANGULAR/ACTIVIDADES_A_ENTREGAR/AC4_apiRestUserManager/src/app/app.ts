import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { FetchService } from './services/fetch-service';
import { UserManager } from './services/user-manager';
import { HttpService } from './services/http-service';

@Component({
  imports: [RouterOutlet, Navbar, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AC4_apiRestUserManager');

  private userManager = inject(UserManager);

  private users = inject(FetchService);

  private httpClient = inject(HttpService);

  ngOnInit(): void {
    this.httpClient.fetchUsersBack().subscribe({
      next: (response) => {
        // if(this.userManager.usuarios.length === 0) return;
        if(response.length === 0){
          this.users.fetch().then((usuarios) => {
            this.userManager.cargarUsuarios(usuarios);
            this.httpClient.addUsersArray(usuarios);
          })
        }else{
          console.log("Se accedió a la base de datos de api/usuarios")
        }
      }
    });
  }
}
