import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TareaManager } from '../../services/tarea-manager';
import { TareaCard } from '../../components/tarea-card/tarea-card';
import { Alerta } from '../../services/tarea-alert';
import { TareaHttp } from '../../services/tarea-http';

@Component({
  imports: [RouterLink, TareaCard],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  taskManager = inject(TareaManager);
  private alerta = inject(Alerta);
  private http = inject(TareaHttp);
  
  private router = inject(Router);

  editarTarea(id:number){
    this.router.navigate(["/tareas/editar", id]);
  }

  eliminarTarea(id: number) {
    this.alerta.confirmar("Esta acción no se puede deshacer, ¿está seguro de que quiere proceder?")
    .then((response) => {
      if (response.isConfirmed) {
        this.http.deleteTarea(id).subscribe({
          next: () => {
            this.taskManager.removeTarea(id);

            this.alerta.exito("La tarea ha sido eliminada exitosamente, volviendo al listado...");
            
          },
          error: () => {
            this.alerta.error("No se pudo eliminar la tarea.");
          }
        });
        this.router.navigate(["/tareas"]);
      }
    });
  }

  verDetalle(id:number){
    this.router.navigate(["/tareas", id]);
  }

}
