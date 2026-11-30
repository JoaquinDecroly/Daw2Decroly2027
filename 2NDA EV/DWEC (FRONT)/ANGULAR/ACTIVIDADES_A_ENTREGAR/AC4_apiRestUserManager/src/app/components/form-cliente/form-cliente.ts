import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserManager } from '../../services/user-manager';
import { IUsuario } from '../../interfaces/iusuario.interfaces';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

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
  /////////////////////

  usuarioEditar: IUsuario | null = null;
  
  usuarioSeleccionado: number = Number(this.route.snapshot.paramMap.get("id"));

  ///////////////////////////
  
  modoEdicion: boolean = false;
  ///////////////////
  nombre:string = "";
  apellido:string = "";
  email:string = "";
  imagen:string = "";

  favorito:boolean = false;
  ///////////////////

  formulario: FormGroup;

  constructor(private formBuilder: FormBuilder){
    this.formulario = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      imagen: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
    });
    
  }



  guardarUserForm() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datosFormulario = this.formulario.getRawValue();

    if (this.modoEdicion && this.usuarioEditar) {
      const usuarioActualizado: IUsuario = {
        id: this.usuarioEditar.id,
        nombre: datosFormulario.nombre,
        apellido: datosFormulario.apellido,
        email: datosFormulario.email,
        imagen: datosFormulario.imagen,
        favorito: this.usuarioEditar.favorito
      };

      this.userManager.agregarUsuario(usuarioActualizado);
    } else {
      const ultimoId = this.userManager.usuarios.reduce(
        (maximo, usuario) => Math.max(maximo, usuario.id),
        0
      );
      const nuevoUsuario: IUsuario = {
        id: ultimoId + 1,
        nombre: datosFormulario.nombre,
        apellido: datosFormulario.apellido,
        email: datosFormulario.email,
        imagen: datosFormulario.imagen,
        favorito: false
      };

      this.userManager.agregarUsuario(nuevoUsuario);
    }

    this.router.navigate(['/usuarios']);
  }

  editarUsuario() {
    if (!this.usuarioSeleccionado) {
      return;
    }

    const user = this.userManager.usuarios.find(
      (u) => u.id === this.usuarioSeleccionado
    );

    if (user) {
      this.modoEdicion = true;
      this.usuarioEditar = user;
      this.formulario.patchValue({
        nombre: user.nombre,
        apellido: user.apellido,
        email: user.email,
        imagen: user.imagen
      });
    }
  }


  ngOnInit(): void {
    this.editarUsuario();
  }
}
