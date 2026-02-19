import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  name!: string;
  getCard() {
    throw new Error('Method not implemented.');
  }

}
