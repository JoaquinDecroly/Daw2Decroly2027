import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IUsuario } from '../interfaces/iusuario.interfaces';
import { IUsuarioTodo } from '../interfaces/iusuario-todo.interfaces';
import { map } from 'rxjs';

@Service()
export class HttpService {
    private httpClient = inject(HttpClient);
    
    private urlInterna:string = "http://localhost:8080/api/usuarios"

//-----------------------------------------
    fetchUsersBack(){
        return this.httpClient.get<IUsuarioTodo>(this.urlInterna).pipe(
            // pipe encadena transformaciones RxJS; map extrae los usuarios y añade los campos locales.
            map(respuesta => respuesta.contenido.map(usuario => ({
                ...usuario,
                _id: crypto.randomUUID(),
                favorito: false
            })))
        );
    }

    fetchUser(id:number){
        return this.httpClient.get<Omit<IUsuario, '_id' | 'favorito'>>(this.urlInterna + "/" + id).pipe(
            map(usuario => ({
                ...usuario,
                _id: crypto.randomUUID(),
                favorito: false
            }))
        );
    }

    //Se omiten _id (generado en Angular), id (generado por el backend) y favorito (dato local).
    addUsers(datos: Omit<IUsuario, '_id' | 'id' | 'favorito'>){
        return this.httpClient.post<Omit<IUsuario, '_id' | 'favorito'>>(this.urlInterna, datos);
    }

    updateUser(id:number){
        return this.httpClient.put<IUsuario>(this.urlInterna + "/" + id, id);
    }

    deleteUser(id:number){
        return this.httpClient.delete<IUsuario>(this.urlInterna + "/" + id)
    }
}
