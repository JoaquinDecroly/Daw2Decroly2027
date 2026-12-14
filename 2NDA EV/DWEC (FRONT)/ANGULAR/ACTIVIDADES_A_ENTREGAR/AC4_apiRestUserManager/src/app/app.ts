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
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    // this.users.fetchUsers() = this.userManager.usuarios;
    if(this.httpClient.fetchUsersBack() == null){
            this.users.fetch().then((usuarios)=> {
            this.userManager.cargarUsuarios(usuarios);
            this.httpClient.addUsersArray(usuarios);
          });
    }else{
      this.httpClient.fetchUsersBack().subscribe({
        next: (val)=> {
          val.map((user) => {
            this.userManager.cargarUsuarios(val)
          })
        }
      })
    }
    
  }
}
