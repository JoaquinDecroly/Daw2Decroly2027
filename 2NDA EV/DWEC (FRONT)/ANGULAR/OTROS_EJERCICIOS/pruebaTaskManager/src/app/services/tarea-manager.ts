import { Service, signal } from '@angular/core';
import { ITarea } from '../interfaces/itarea.interfaces';
import { ITareaAPI } from '../interfaces/itarea-api.interfaces';

@Service()
export class TareaManager {
    tareas:ITarea[] = [];

//--------------CONTADORES--------------
    readonly totalTareas = signal(this.tareas.length);
    readonly ultimasTareasAnadidas = signal(this.tareas.slice(-3).reverse());

//    //FETCH API 
//     fetch() {
//         return fetch("https://jsonplaceholder.typicode.com/todos")
//         .then((response) => {
//         console.log("Respuesta:", response);
//         return response.json();
//         })
//         .then((datos: ITareaAPI[]) => {
//         console.log("Datos originales de la API:", datos);

//         this.tareas = datos.map((tarea) => {
//             return {
//             id: tarea.id,
//             titulo: tarea.title,
//             descripcion: "Sin descripción",
//             categoria: "Personal",
//             prioridad: "Media",
//             estado: tarea.completed ? "Completada" : "Pendiente",
//             fecha: new Date().toISOString().split('T')[0]
//             };
//         });

//         console.log("Tareas transformadas:", this.tareas);
//         });
//     }

    
//---------------------------------------------------------------------    
    //LOGICA TAREAS
        
    private actualizarContadores() {
        this.totalTareas.set(this.tareas.length);
        this.ultimasTareasAnadidas.set(this.tareas.slice(-3).reverse());
    }
    
    //------CARGAR TAREAS (UTILIZADO EN APP.TS)-----
    cargarTareas(tareas: ITarea[]) {
        this.tareas = tareas;
        this.actualizarContadores();
    }

    obtenerTarea(id: number): ITarea | undefined {
        return this.tareas.find((tarea) => tarea.id === id);
    }

    //-------AÑADIR TAREA-------
    addTarea(tarea:ITarea){
        const index = this.tareas.findIndex((t)=>
        tarea.id === t.id);

        if(index != (-1)){
            this.tareas[index] = tarea;
        }else{
            this.tareas.push(tarea);
        }

        this.actualizarContadores();
    }

    //-------ELIMINAR TAREA--------
    removeTarea(id:number):boolean{
        const index = this.tareas.findIndex((t)=> 
        t.id === id);

        if(index !== (-1)){ //existe
            this.tareas.splice(index, 1);
            this.actualizarContadores();
            return true;
        }

        return false;
    
    }

    //-----ACTUALIZAR TAREA--------
    updateTarea(tarea:ITarea){
        const index = this.tareas.findIndex((t) =>
        t.id === tarea.id);

        if(index !== (-1)){//existe
            this.tareas.splice(index, 1, tarea);//borrar index, 1 unidad, intercambiar por tarea (modificada) 

            this.actualizarContadores();      
        
        }
    }

}
