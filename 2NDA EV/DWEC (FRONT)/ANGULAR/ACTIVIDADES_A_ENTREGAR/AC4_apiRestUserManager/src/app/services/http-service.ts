import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IUsuario } from '../interfaces/iusuario.interfaces';

@Service()
export class HttpService {
    private httpClient = inject(HttpClient);
    
    private urlExterna:string = "https://peticiones.online/api/users";
    private urlInterna:string = "http://localhost:8080/api/usuarios"

    fetchUsersAPIExterna() {
        return this.httpClient.get<IUsuario[]>(this.urlExterna);
    }
//-----------------------------------------
    fetchUsersBack(){
        return this.httpClient.get<IUsuario[]>(this.urlInterna);
    }

    fetchUser(id:number){
        return this.httpClient.get<IUsuario>(this.urlExterna + "/" + id)
    }

    addUsers(user:IUsuario){
        return this.httpClient.post<IUsuario>(this.urlExterna, user);
    }

    updateUser(user:IUsuario){
        return this.httpClient.put<IUsuario>(this.urlExterna + "/" + user._id, user);
    }

    deleteUser(user:IUsuario){
        return this.httpClient.delete<IUsuario>(this.urlExterna + "/" + user._id)
    }
}
