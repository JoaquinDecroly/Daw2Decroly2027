import { IUsuario } from "./iusuario.interfaces";

export interface IUsuarioTodo {
    pagina:number;
    tamano:number;
    totalElementos:number;
    totalPaginas:number;
    contenido:Omit<IUsuario, '_id' | 'favorito'>[];
}
