import { IUsuario } from "./iusuario.interfaces";

export interface IUsuarioTodo {
    page:number;
    per_page:number;
    total:number;
    total_pages:number;
    results:Omit<IUsuario, 'favorito'>[];
}
