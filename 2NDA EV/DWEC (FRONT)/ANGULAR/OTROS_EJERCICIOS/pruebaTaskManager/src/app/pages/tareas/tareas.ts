import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TareaCard } from '../../components/tarea-card/tarea-card';
import { TareaManager } from '../../services/tarea-manager';
import { TareaHttp } from '../../services/tarea-http';
import { Alerta } from '../../services/tarea-alert';

@Component({
  imports: [RouterLink, TareaCard],
  selector: 'app-tareas',
  styleUrl: './tareas.css',
  templateUrl: './tareas.html',
})
export class Tareas {

  private tareaManager = inject(TareaManager);
  private tareasHttp = inject(TareaHttp);
  private alert = inject(Alerta);

  private router = inject(Router);

  errorEliminar = signal<string | null>(null);

  obtenerTareas(){
    return this.tareaManager.tareas;
  }

  verDetalle(id: number) {
    this.router.navigate(['/tareas', id]);
  }

  eliminarTarea(id: number) {
    this.errorEliminar.set(null);

    this.alert.confirmar("¿Esta seguro de que desea borrar esta tarea? Dicha acción es irreversible")
      .then((response)=> {
        if(response.isConfirmed){
          this.tareasHttp.deleteTarea(id).subscribe({
            next: () => this.tareaManager.removeTarea(id),
            error: (error: HttpErrorResponse) => {
              this.errorEliminar.set(
                error.error?.detail ?? error.error?.message ?? error.message
              );
            }
        });
      }
    });

    
  }

  editarTarea(id: number) {
    this.router.navigate(['/tareas/editar', id]);
  }
}
