import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TareaCard } from '../../components/tarea-card/tarea-card';
import { TareaManager } from '../../services/tarea-manager';
import { TareaHttp } from '../../services/tarea-http';

@Component({
  imports: [RouterLink, TareaCard],
  selector: 'app-tareas',
  styleUrl: './tareas.css',
  templateUrl: './tareas.html',
})
export class Tareas {
  private tareaManager = inject(TareaManager);
  private tareasHttp = inject(TareaHttp);

  private router = inject(Router);

  obtenrTareas(){
    return this.tareaManager.tareas;
  }
}
