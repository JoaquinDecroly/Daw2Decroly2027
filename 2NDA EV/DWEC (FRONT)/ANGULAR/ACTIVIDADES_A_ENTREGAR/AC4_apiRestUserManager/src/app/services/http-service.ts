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
        return this.httpClient.get<IUsuarioTodo>(this.urlInterna, {
            params: { pagina: 0, tamano: 10 }
        }).pipe(
            // pipe encadena transformaciones RxJS; map extrae los usuarios y añade los campos locales.
            map(respuesta => respuesta.contenido.map(usuario => ({
                ...usuario,
                favorito: false
            })))
        );
    }

    fetchUser(id:number){
        return this.httpClient.get<Omit<IUsuario, 'favorito'>>(this.urlInterna + "/" + id).pipe(
            map(usuario => ({
                ...usuario,
                favorito: false
            }))
        );
    }

    // _id e id los genera o conserva el backend; favorito es un dato local.
    addUsers(datos: Omit<IUsuario, '_id' | 'id' | 'favorito'>){
        return this.httpClient.post<Omit<IUsuario, 'favorito'>>(this.urlInterna, datos);
    }

    updateUser(id:number, datos: Omit<IUsuario, '_id' | 'id' | 'favorito'>){
        return this.httpClient.put<Omit<IUsuario, 'favorito'>>(this.urlInterna + "/" + id, datos);
    }

    deleteUser(id:number){
        return this.httpClient.delete<void>(this.urlInterna + "/" + id)
    }
}
