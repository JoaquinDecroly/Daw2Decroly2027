import { Service, signal } from '@angular/core';
import { IUsuario } from '../interfaces/iusuario.interfaces';

@Service()
export class UserManager {
    usuarios:IUsuario[]=[
        {
            id: 1,
            nombre:"AAA",
            apellido:"aaa",
            username: "Aaa",
            email: "AAAaaa@gmail.com",
            imagen: "",
            favorito: false
        },
        {
           id: 2,
            nombre:"BBB",
            apellido:"bbb",
            username: "Bbb",
            email: "AAAaaa@gmail.com",
            imagen: "",
            favorito: false
        },
        {
           id: 3,
            nombre:"CCC",
            apellido:"ccc",
            username: "Ccc",
            email: "AAAaaa@gmail.com",
            imagen: "",
            favorito: false
        },
        {
           id: 4,
            nombre:"DDD",
            apellido:"ddd",
            username:"Ddd",
            email: "AAAaaa@gmail.com",
            imagen: "",
            favorito: false
        }
    ];

    favoritos: IUsuario[] = [];

    readonly totalUsuarios = signal(this.usuarios.length);
    readonly totalFavoritos = signal(this.favoritos.length);
    readonly ultimosAnadidos = signal(this.usuarios.slice(-3).reverse());

    private actualizarContadores() {
        this.totalUsuarios.set(this.usuarios.length);
        this.totalFavoritos.set(this.favoritos.length);
        this.ultimosAnadidos.set(this.usuarios.slice(-3).reverse());
    }

    agregarUsuario(usuario:IUsuario){
        const index = this.usuarios.findIndex((u) =>
            u.id === usuario.id
        );

        if (index !== -1) {
            this.usuarios[index] = usuario;
        } else {
            this.usuarios.push(usuario);
        }

        const indexFavorito = this.favoritos.findIndex((f) => f.id === usuario.id);
        if (usuario.favorito) {
            if (indexFavorito !== -1) {
                this.favoritos[indexFavorito] = usuario;
            } else {
                this.favoritos.push(usuario);
            }
        } else if (indexFavorito !== -1) {
            this.favoritos.splice(indexFavorito, 1);
        }

        this.actualizarContadores();
    }

    eliminarUsuario(id: number) {
        const index = this.usuarios.findIndex(u => u.id === id);

        if (index !== -1) {
            this.usuarios.splice(index, 1);
        }

        const indexFavorito = this.favoritos.findIndex(f => f.id === id);

        if (indexFavorito !== -1) {
            this.favoritos.splice(indexFavorito, 1);
        }

        this.actualizarContadores();
    }


    actualizarUsuario(usuario:IUsuario){
        const index = this.usuarios.findIndex((u) =>
        u.id === usuario.id
        );

        if(index != (-1)){
            this.usuarios.splice(index, 1, usuario);

            const indexFavorito = this.favoritos.findIndex((f) => f.id === usuario.id);
            if (usuario.favorito) {
                if (indexFavorito !== -1) {
                    this.favoritos[indexFavorito] = usuario;
                } else {
                    this.favoritos.push(usuario);
                }
            } else if (indexFavorito !== -1) {
                this.favoritos.splice(indexFavorito, 1);
            }

            this.actualizarContadores();
        }
    }

    anadirFavorito(id: number) {
        const usuarioSeleccionado = this.usuarios.find((u) =>
            u.id === id
        );

        if (usuarioSeleccionado) {
            usuarioSeleccionado.favorito = true;
            const indexFavorito = this.favoritos.findIndex((f) =>
                f.id === usuarioSeleccionado.id
            );
            if (indexFavorito !== -1) {
                this.favoritos[indexFavorito] = usuarioSeleccionado;
            } else {
                this.favoritos.push(usuarioSeleccionado);
            }

            this.actualizarContadores();
        }

    }

    eliminarFavorito(id: number) {
        const index = this.favoritos.findIndex((f) =>
            f.id === id
        );

        if (index !== -1) {
            this.favoritos.splice(index, 1);
        }

        const juego = this.usuarios.find((u) => u.id === id);
        if (juego) {
            juego.favorito = false;
        }

        this.actualizarContadores();
    }


    existUsuario(id:number):boolean{
        return this.usuarios.some((u) =>
        id === u.id
        );
    }


    obtenerUsuario(id:number){
        return this.usuarios.find((u)=> u.id === id);
    }

}
