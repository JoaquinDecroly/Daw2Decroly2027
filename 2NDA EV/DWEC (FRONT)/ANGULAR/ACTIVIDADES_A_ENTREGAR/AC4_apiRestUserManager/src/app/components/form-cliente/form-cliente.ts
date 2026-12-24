import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserManager } from '../../services/user-manager';
import { IUsuario } from '../../interfaces/iusuario.interfaces';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { HttpService } from '../../services/http-service';


@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-form-cliente',
  styleUrl: './form-cliente.css',
  templateUrl: './form-cliente.html',
})
export class FormCliente {
  private route = inject(ActivatedRoute);

  private userManager = inject(UserManager);
  
  private router = inject(Router);
  private httpService = inject(HttpService);
  /////////////////////

  usuarioEditar: IUsuario | null = null;
  
  usuarioSeleccionado: number = Number(this.route.snapshot.paramMap.get("id"));

  ///////////////////////////
  
  modoEdicion: boolean = false;

  showPassword = false;
  ///////////////////
  _id: number = 0;
  
  nombre:string = "";
  apellido:string = "";
  username:string = "";
  email:string = "";
  imagen:string = "";
  password:string = "";

  favorito:boolean = false;
  ///////////////////

  formulario: FormGroup;
  guardando = signal(false);
  errorGuardado = signal<string | null>(null);

  constructor(private formBuilder: FormBuilder){
    this.formulario = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100), Validators.pattern(/^[\p{L}\p{M}][\p{L}\p{M} '-]*$/u)]],
      apellido: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100), Validators.pattern(/^[\p{L}\p{M}][\p{L}\p{M} '-]*$/u)]],
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z0-9_]+$/)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      imagen: ['', [Validators.required, Validators.maxLength(500), Validators.pattern(/^https:\/\/.+/)]]
    });
    
  }


  guardarUserForm() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    if (this.modoEdicion && !this.usuarioEditar) {
      return;
    }

    const datosFormulario = this.formulario.getRawValue();
    this.errorGuardado.set(null);
    this.guardando.set(true);

    if (this.modoEdicion && this.usuarioEditar) {
      const usuarioOriginal = this.usuarioEditar;
      this.httpService.updateUser(usuarioOriginal.id, datosFormulario).subscribe({
        next: usuario => {
          this.guardando.set(false);
          this.userManager.actualizarUsuario({
            ...usuario,
            favorito: usuarioOriginal.favorito
          });
          this.router.navigate(['/usuarios']);
        },
        error: error => this.mostrarErrorGuardar(error)
      });
      return;
    }

    this.httpService.addUsers(datosFormulario).subscribe({
      next: usuario => {
        this.guardando.set(false);
        this.userManager.agregarUsuario({
          ...usuario,
          favorito: false
        });
        this.router.navigate(['/usuarios']);
      },
      error: error => this.mostrarErrorGuardar(error)
    });
  }

  private mostrarErrorGuardar(error: HttpErrorResponse) {
    this.guardando.set(false);
    this.errorGuardado.set(
      error.error?.detail ?? error.error?.message ?? error.message
    );
  }

  editarUsuario() {
    if (!this.usuarioSeleccionado) {
      return;
    }

    this.modoEdicion = true;
    this.errorGuardado.set(null);
    this.guardando.set(true);

    this.httpService.fetchUser(this.usuarioSeleccionado).subscribe({
      next: user => {
        this.guardando.set(false);
        const usuarioLocal = this.userManager.obtenerUsuario(user.id);
        this.usuarioEditar = {
          ...user,
          favorito: usuarioLocal?.favorito ?? false
        };
        this.formulario.patchValue({
          nombre: user.nombre,
          apellido: user.apellido,
          username: user.username,
          email: user.email,
          imagen: user.imagen,
          password: user.password
        });
      },
      error: error => this.mostrarErrorGuardar(error)
    });
  }


  ngOnInit(): void {
    this.editarUsuario();
  }
}
