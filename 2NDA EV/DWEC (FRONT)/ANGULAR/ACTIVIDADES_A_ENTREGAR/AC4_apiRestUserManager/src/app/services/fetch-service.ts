import { Service } from '@angular/core';
import { IUsuario } from '../interfaces/iusuario.interfaces';

@Service()
export class FetchService {

    private usuarios: IUsuario[];
    private url: string = "https://peticiones.online/users";
    private id: number;

    constructor() {
        this.usuarios = [];
        this.fetchUsers();
        this.id = this.usuarios.length;
    }

    fetchUsers(): IUsuario[] {
        return this.usuarios;
    }

    private fetch() {
        fetch(this.url)
            .then(response => response.json())
            .then(datos => {
                datos.forEach((element: any) => {
                    let usuario: IUsuario = element as IUsuario;
                    this.usuarios.push(usuario);
                });
            });
    }
}
