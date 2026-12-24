import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TareaManager } from './services/tarea-manager';
import { TareaHttp } from './services/tarea-http';
import { ITarea } from './interfaces/itarea.interfaces';
import { Navbard } from './components/navbard/navbard';
import { Inicio } from './pages/inicio/inicio';

@Component({
  imports: [RouterOutlet, Navbard, Inicio],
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
      next: (tareas) => {
        const tareasMapeadas = tareas.map((tarea) => ({
          id: tarea.id,
          titulo: tarea.title,
          descripcion: 'Sin descripción',
          categoria: 'Personal',
          prioridad: 'Media',
          estado: tarea.completed ? 'Completada' : 'Pendiente',
          fecha: new Date().toISOString().split('T')[0]
        } as ITarea));

        this.tareaManager.cargarTareas(tareasMapeadas);
      }
    });
  }
}
