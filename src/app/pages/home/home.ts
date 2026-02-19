import { Component } from '@angular/core';
import { Header } from "../../components/header/header";
import { CardBox } from "../../components/card-box/card-box";
import { AmountBox } from "../../components/amount-box/amount-box";
import { CarouselItems } from "../../components/carousel-items/carousel-items";

@Component({
  selector: 'app-home',
  imports: [Header, CardBox, AmountBox, CarouselItems],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
