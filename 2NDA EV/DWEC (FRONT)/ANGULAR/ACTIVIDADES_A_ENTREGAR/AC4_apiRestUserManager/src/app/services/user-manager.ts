import { inject, Service, signal } from '@angular/core';
import { IUsuario } from '../interfaces/iusuario.interfaces';
import { FetchService } from './fetch-service';

@Service()
export class UserManager {

    usuarios:IUsuario[]=[
        // {
        //     "_id": "63740fede2c75d8744f80a4a",
        //     "id": 12,
        //     "nombre": "Norma",
        //     "apellido": "Torres Nevárez",
        //     "username": "norma.torresnevarez",
        //     "email": "norma.torresnevarez@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=norma.torresnevarez@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a4c",
        //     "id": 14,
        //     "nombre": "Graciela",
        //     "apellido": "Ponce Abeyta",
        //     "username": "graciela.ponceabeyta",
        //     "email": "graciela.ponceabeyta@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=graciela.ponceabeyta@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a4d",
        //     "id": 15,
        //     "nombre": "Rosa",
        //     "apellido": "Polanco Melgar",
        //     "username": "rosa.polancomelgar",
        //     "email": "rosa.polancomelgar@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=rosa.polancomelgar@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a42",
        //     "id": 3,
        //     "nombre": "Emilio",
        //     "apellido": "Alva Durán",
        //     "username": "emilio.alva",
        //     "email": "emilio.alvaduran@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=emilio.alvaduran@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a45",
        //     "id": 6,
        //     "nombre": "Débora",
        //     "apellido": "Banda Alcalá",
        //     "username": "debora.bandaalcala",
        //     "email": "debora.bandaalcala@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=debora.bandaalcala@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a43",
        //     "id": 4,
        //     "nombre": "Armando",
        //     "apellido": "Perea Sedillo",
        //     "username": "armando.pereasedillo",
        //     "email": "armando.pereasedillo@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=armando.pereasedillo@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a49",
        //     "id": 10,
        //     "nombre": "Gonzalo",
        //     "apellido": "Álvarez Otero",
        //     "username": "gonzalo.alvarezotero",
        //     "email": "gonzalo.alvarezotero@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=gonzalo.alvarezotero@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a48",
        //     "id": 11,
        //     "nombre": "Raúl",
        //     "apellido": "Ibarra Echevarría",
        //     "username": "raul.ibarraechevarria",
        //     "email": "raul.ibarraechevarria@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=raul.ibarraechevarria@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a4b",
        //     "id": 13,
        //     "nombre": "Ernesto",
        //     "apellido": "Alaníz Corral",
        //     "username": "ernesto.alanizcorral",
        //     "email": "ernesto.alanizcorral@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=ernesto.alanizcorral@peticiones.online",
        //     "password": "user12345",
        //     "favorito": false
        // },
        // {
        //     "_id": "63740fede2c75d8744f80a3f",
        //     "id": 9,
        //     "nombre": "Clemente",
        //     "apellido": "Alonzo Mayorga",
        //     "username": "clemente.alonzomayorga",
        //     "email": "clemente.alonzomayorga@peticiones.online",
        //     "imagen": "https://i.pravatar.cc/500?u=clemente.alonzomayorga@peticiones.online",
        //     "password": "user12345",
        //     "favorito": true
        // }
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

    cargarUsuarios(usuarios: IUsuario[]) {
        this.usuarios = usuarios;
        this.favoritos = usuarios.filter((usuario) => usuario.favorito);
        this.actualizarContadores();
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
