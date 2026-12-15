import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserManager } from '../../services/user-manager';
import { IUsuario } from '../../interfaces/iusuario.interfaces';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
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

  private httpClient = inject(HttpService);
  /////////////////////

  usuarioEditar: IUsuario | null = null;
  
  usuarioSeleccionado: number = Number(this.route.snapshot.paramMap.get("id"));

  ///////////////////////////
  
  modoEdicion: boolean = false;

  showPassword = false;
  ///////////////////
  _id: number = 0;
  
  first_name:string = "";
  last_name:string = "";
  username:string = "";
  email:string = "";
  image:string = "";
  password:string = "";

  favorito:boolean = false;
  ///////////////////

  formulario: FormGroup;

  constructor(private formBuilder: FormBuilder){
    this.formulario = this.formBuilder.group({
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      username: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern("/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8,15}/")]],
      image: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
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
        _id: this.usuarioEditar._id,
        id: this.usuarioEditar.id,
        first_name: datosFormulario.first_name,
        last_name: datosFormulario.last_name,
        username: datosFormulario.username,
        email: datosFormulario.email,
        image: datosFormulario.image,
        password: datosFormulario.password,
        favorito: this.usuarioEditar.favorito
      };

      this.userManager.agregarUsuario(usuarioActualizado);
      this.httpClient.updateUser(usuarioActualizado).subscribe({
      next: (response)=> {
        alert("Usuario actualizado correctamente: " + response._id);
      },
      error: (error)=> {
        console.log(error);
      }
    });;
    
    } else {
      const ultimoId = this.userManager.usuarios.reduce(
        (maximo, usuario) => Math.max(maximo, usuario.id),
        0
      );
      const nuevoUsuario: IUsuario = {
        _id: crypto.randomUUID(),
        id: ultimoId + 1,
        first_name: datosFormulario.first_name,
        last_name: datosFormulario.last_name,
        username: datosFormulario.username,
        email: datosFormulario.email,
        image: datosFormulario.image,
        password: datosFormulario.password,
        favorito: false
      };

      this.userManager.agregarUsuario(nuevoUsuario);
      this.httpClient.addUser(nuevoUsuario).subscribe({
      next: (response)=> {
        alert("Usuario añadido correctamente: " + response._id);
      },
      error: (error)=> {
        console.log(error);
      }
    });;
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

      this.formulario = new FormGroup({
        first_name: new FormControl(user.first_name),
        last_name: new FormControl(user.last_name),
        username: new FormControl(user.username),
        email: new FormControl(user.email),
        image: new FormControl(user.image),
        password: new FormControl(user.password)
      });
    }
  }


  ngOnInit(): void {
    this.editarUsuario();
  }
}
