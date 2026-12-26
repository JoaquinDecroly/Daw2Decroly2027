import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TareaManager } from '../../services/tarea-manager';
import { ITarea } from '../../interfaces/itarea.interfaces';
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

  tarea?: ITarea;
  cargando = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id)) {
        this.cargando.set(false);
        this.error.set('No se ha encontrado la tarea solicitada.');
        return;
      }

      const tareaLocal = this.taskManager.obtenerTarea(id);
      if (tareaLocal) {
        this.tarea = tareaLocal;
        this.cargando.set(false);
        return;
      }

      this.http.getTarea(id).subscribe({
        next: (tarea) => {
          this.tarea = {
            id: tarea.id,
            titulo: tarea.title,
            descripcion: 'Sin descripción',
            categoria: 'Personal',
            prioridad: 'Media',
            estado: tarea.completed ? 'Completada' : 'Pendiente',
            fecha: new Date().toISOString().split('T')[0]
          };
          this.cargando.set(false);
        },
        error: (response: HttpErrorResponse) => {
          this.cargando.set(false);
          this.error.set(
            response.error?.detail ??
            response.error?.message ??
            'No se ha podido cargar la tarea.'
          );
        }
      });
    });
  }

  editarTarea(){
    if(this.tarea){
      this.router.navigate(["/tareas/editar", this.tarea.id])}
  }

  borrarTarea(){
    if(this.tarea){
      const tarea = this.tarea;
      this.alert.confirmar("¿Esta seguro de que desea borrar esta tarea? Dicha acción es irreversible")
      .then((response)=> {
        if(response.isConfirmed){
          this.http.deleteTarea(tarea.id).subscribe({
            next: () => this.taskManager.removeTarea(tarea.id),
        });
      }
    });
    }
  }

  

  





}
