import { Component } from '@angular/core';
import { RentalServices } from '../rental.service';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {

  constructor(public carserv:RentalServices){
    this.carserv.PaymentMessenger.subscribe((result)=>{
      console.log(result);
            })
  }
}
