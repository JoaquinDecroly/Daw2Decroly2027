import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TareaManager } from '../../services/tarea-manager';
import { ITarea } from '../../interfaces/itarea.interfaces';
import { ITareaAPI } from '../../interfaces/itarea-api.interfaces';
import { TareaHttp } from '../../services/tarea-http';
import { HttpErrorResponse } from '@angular/common/http';
import { Alerta } from '../../services/tarea-alert';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle',
  styleUrl: './detalle.css',
  templateUrl: './detalle.html',
})
export class Detalle {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private http = inject(TareaHttp);

  private alert = inject(Alerta);

  private taskManager = inject(TareaManager);

  tarea!: ITareaAPI;

  editarTarea(){
    if(this.tarea){
      this.router.navigate(["/tareas/editar", this.tarea.id])}
  }

  borrarTarea(){
    if(this.tarea){
      this.alert.confirmar("¿Esta seguro de que desea borrar esta tarea? Dicha acción es irreversible")
      .then((response)=> {
        if(response.isConfirmed){
          this.http.deleteTarea(this.tarea.id).subscribe({
            next: () => this.taskManager.removeTarea(this.tarea.id),
        });
      }
    });
    }
  }

  

  





}
