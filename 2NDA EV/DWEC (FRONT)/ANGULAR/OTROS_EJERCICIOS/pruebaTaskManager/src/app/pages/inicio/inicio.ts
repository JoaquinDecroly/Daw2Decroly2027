import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TareaManager } from '../../services/tarea-manager';
import { TareaCard } from '../../components/tarea-card/tarea-card';
import { Alerta } from '../../services/tarea-alert';

@Component({
  imports: [RouterLink, TareaCard],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  private taskManager = inject(TareaManager);
  private alerta = inject(Alerta);
  
  private router = inject(Router);

  editarTarea(id:number){
    this.router.navigate(["/tareas/editar", id]);
  }

  eliminarTarea(id:number){
    this.alerta.informacion("Esta acción no se puede deshacer");

      const eliminado = Boolean(this.taskManager.removeTarea(id));

      if(eliminado){
        this.alerta.exito("La tarea ha sido eliminada exitosamente, volviendo al listado...");
        this.router.navigate(["/tareas"]);
      }else{
        this.alerta.error("No se pudo eliminar, volviendo al listado...");
        this.router.navigate(["/tareas"]);
      }
  }

  verDetalle(id:number){
    this.router.navigate(["/tareas", id]);
  }



  







}
