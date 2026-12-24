
import { Component, inject, signal } from '@angular/core';
import { TareaManager } from '../../services/tarea-manager';
import { TareaHttp } from '../../services/tarea-http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ITarea } from '../../interfaces/itarea.interfaces';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-formulario',
  styleUrl: './formulario.css',
  templateUrl: './formulario.html',
})
export class Formulario {
  private route = inject(ActivatedRoute);

  private router = inject(Router);

  private taskManager = inject(TareaManager);

  private http = inject(TareaHttp);

  //---------------------
  tareaEditar: ITarea | null = null;

  tareaSeleccionada: number = Number(this.route.snapshot.paramMap.get("id"));

  editando: boolean = false;
  //-------------------------

  //----CAMPOS-----
  titulo: string = "";
  descripcion: string = "";
  categoria: string = "";
  prioridad: string = "";
  estado: string = "";
  fecha: string = "";
  //---------------------------

  formulario: FormGroup;
  guardando = signal(false);
  errorGuardado = signal<string | null>(null);

  constructor(private formBuilder: FormBuilder) {
    this.formulario = this.formBuilder.group({
      titulo: ["", [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(50),
        Validators.pattern(/^[\p{L}\p{M}][\p{L}\p{M} '-]*$/u)
      ]],

      descripcion: ["", [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(100)
      ]],

      categoria: ["", Validators.required],

      prioridad: ["", Validators.required],

      estado: ["", Validators.required],

      fecha: ["", Validators.required]
    });
  }

  guardarTask() {
    //FORMULARIO INVÁLIDO
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    //DISCREPANCIA (EDITANDO SIN TAREA SELECCIONADA PARA EDITAR)
    if (this.editando && !this.tareaEditar) {
      return;
    }

    //----OBTENIENDO DATOS-----
    const datos = this.formulario.getRawValue();
    this.errorGuardado.set(null);
    this.guardando.set(true);

    //------PARA EDITAR TAREA--------
    if (this.editando && this.tareaEditar) {
      const tareaOrigin = this.tareaEditar;

      this.http.updateTarea(tareaOrigin.id, datos).subscribe({
        next: (tarea) => {
          this.guardando.set(false);

          this.taskManager.updateTarea({
            ...tarea
          });

          this.router.navigate(["/tareas"]);
        },
        error: error => this.mostrarErrorGuardar(error)
      });
      return;
    }

    //--------PARA GUARDAR TAREA----------
    this.http.createTarea(datos).subscribe({
      next: (tarea) => {
        this.guardando.set(false);

        this.taskManager.addTarea({
          ...tarea
        });

        this.router.navigate(["/tareas"]);
      },
      error: error => this.mostrarErrorGuardar(error)
    });
    return;
  }

  editarTarea() {
    if (!Number.isInteger(this.tareaSeleccionada) || this.tareaSeleccionada <= 0) {
      this.errorGuardado.set('El identificador de la tarea no es válido.');
      return;
    }

    const tarea = this.taskManager.obtenerTarea(this.tareaSeleccionada);

    if (!tarea) {
      this.errorGuardado.set('No se encontró la tarea seleccionada.');
      return;
    }

    this.tareaEditar = tarea;
    this.editando = true;
    this.errorGuardado.set(null);

    this.formulario.patchValue({
      titulo: tarea.titulo,
      descripcion: tarea.descripcion,
      categoria: tarea.categoria,
      prioridad: tarea.prioridad,
      estado: tarea.estado,
      fecha: tarea.fecha
    });
  }

  //-----INICIAR EDITAR TAREA NADA MÁS SE CARGUE EL COMPONENTE DEL FORMULARIO-------
  ngOnInit(): void {
    if (this.route.snapshot.paramMap.has('id')) {
      this.editarTarea();
    }
  }

  //--------------AUXILIAR----------------
  private mostrarErrorGuardar(error: HttpErrorResponse) {
    this.guardando.set(false);

    this.errorGuardado.set(
      error.error?.detail ?? error.error?.message ?? error.message
    );
  }
}
