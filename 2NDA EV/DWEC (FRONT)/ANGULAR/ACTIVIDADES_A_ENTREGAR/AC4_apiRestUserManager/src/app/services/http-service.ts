import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IUsuario } from '../interfaces/iusuario.interfaces';

@Service()
export class HttpService {
    private httpClient = inject(HttpClient);
    
    private urlInterna:string = "http://localhost:8080/api/usuarios"

    fetchUsersBack(){
        return this.httpClient.get<IUsuario[]>(this.urlInterna);
    }

    fetchUser(id:number){
        return this.httpClient.get<IUsuario>(this.urlInterna + "/" + id)
    }

    addUsersArray(users:IUsuario[]){
        return this.httpClient.post<IUsuario[]>(this.urlInterna + "/list", users);
    }

    addUser(user:IUsuario){
        return this.httpClient.post<IUsuario>(this.urlInterna, user);
    }

    updateUser(user:IUsuario){
        return this.httpClient.put<IUsuario>(this.urlInterna + "/" + user._id, user);
    }

    deleteUser(id:number){
        return this.httpClient.delete<IUsuario>(this.urlInterna + "/" + id)
    }
}
