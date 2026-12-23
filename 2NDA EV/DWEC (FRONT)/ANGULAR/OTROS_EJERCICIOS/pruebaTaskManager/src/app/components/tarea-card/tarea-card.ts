import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ITarea } from '../../interfaces/itarea.interfaces';

@Component({
  imports: [],
  selector: 'app-tarea-card',
  styleUrl: './tarea-card.css',
  templateUrl: './tarea-card.html',
})
export class TareaCard {
  @Input() tarea !: ITarea;

  @Output() editar = new EventEmitter<number>();

  @Output() eliminar = new EventEmitter<number>();

  @Output() verDetalle = new EventEmitter<number>();
}
