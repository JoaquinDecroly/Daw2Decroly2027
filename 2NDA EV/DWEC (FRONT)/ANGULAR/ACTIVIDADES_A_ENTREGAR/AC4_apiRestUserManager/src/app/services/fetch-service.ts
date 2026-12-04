import { Service } from '@angular/core';
import { IUsuario } from '../interfaces/iusuario.interfaces';
import { IUsuarioTodo } from '../interfaces/iusuario-todo.interfaces';

@Service()
export class FetchService {

    private usuarios: IUsuario[];
    private url: string = "https://peticiones.online/api/users";
    private id: number;

    constructor() {
        this.usuarios = [];
        this.fetchUsers();
        this.id = this.usuarios.length;
    }

    fetchUsers(): IUsuario[] {
        return this.usuarios;
    }

    fetch() {
        return fetch(this.url)
            .then((response) => {
                console.log('Estado HTTP:', response.status);
            return response.json();
            })
            .then((datos: IUsuarioTodo) => {
                console.log('Datos originales de la API:', datos);

                this.usuarios = datos.results.map((usuario) => ({
                    ...usuario,
                    favorito: false
                }));

                console.log('Usuarios transformados:', this.usuarios);

            return this.usuarios;
            })
            .catch((error) => {
                console.error('Error al obtener los usuarios:', error);
            return [];
            });
    }
}
