import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Card } from '../../interfaces/card';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta.component.html',
  styleUrls: ['./tarjeta.component.css']
})
export class TarjetaComponent {
  @Input() 
  myCard!:Card;

  @Output() selectedCard = new EventEmitter<number>();

  @Input() indice:number = 0;

  seleccionDeTarjeta(){
    console.log("Se va a emitir un evento");
    this.selectedCard.emit(this.indice);
  }
}
