import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TareaManager } from './services/tarea-manager';
import { TareaHttp } from './services/tarea-http';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('pruebaTaskManager');

  private tareaManager = inject(TareaManager);
  private http = inject(TareaHttp);

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.http.getAllTareas().subscribe({
      next: (tareas)=> {
        this.tareaManager.cargarTareas([tareas]);
      }
    })
  }
}
