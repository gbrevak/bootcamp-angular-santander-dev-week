import { Component, OnInit } from '@angular/core';
import { LogoWhiteComponent } from "../../../assets/svgs/logo-white/logo-white.component";
import { AccountDataModel } from '../model/accountDataModel';
import { CardService } from '../../services/cardService';

@Component({
  selector: 'app-card-box',
  imports: [LogoWhiteComponent],
  templateUrl: './card-box.html',
  styleUrl: './card-box.css',
})
export class CardBox implements OnInit {

  constructor(private service: CardService){}
  ngOnInit(): void{

    this.getAccountData();
  }

  accountData: AccountDataModel={
    name: '0',
    account:{
      agency: '0',
      number: '0',
    },
    card:{
      number: '0',
      limit: 0
    }
  };

getAccountData() {
  this.service.getCard().subscribe((data: AccountDataModel) => {
    Object.assign(this.accountData, data);
  });
}

}
