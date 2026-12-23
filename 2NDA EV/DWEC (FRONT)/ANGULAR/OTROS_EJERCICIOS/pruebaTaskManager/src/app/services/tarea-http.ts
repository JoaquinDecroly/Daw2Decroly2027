import { HttpClient } from '@angular/common/http';
import { UrlCodec } from '@angular/common/upgrade';
import { inject, Service } from '@angular/core';
import { ITarea } from '../interfaces/itarea.interfaces';

@Service()
export class TareaHttp {
    private http = inject(HttpClient);
    private url = "https://jsonplaceholder.typicode.com/todos";

    getAllTareas(){
        return this.http.get<ITarea>(this.url);
    }

    getTarea(id:number){
       return this.http.get<ITarea>(this.url + "/" + id);
    }    

    createTarea(tarea:ITarea){
        return this.http.post<ITarea>(this.url, tarea);
    }

    deleteTarea(id:number){
        return this.http.delete<void>(this.url + "/" + id);
    }

    updateTarea(tarea:ITarea){
        return this.http.put<ITarea>(this.url + "/" + tarea.id, tarea);
    }


    
    
    }
