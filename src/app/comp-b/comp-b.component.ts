import { Component } from '@angular/core';
import { RentalServices } from '../rental.service';
import { CarsRental } from '../cars.slot';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {

  constructor(public carserv:RentalServices,public availSlot:CarsRental){
    this.carserv.PaymentMessenger.subscribe((result)=>{
      console.log(result);
            })
  }
  
  availbleSlots: string[] = [];
  GetAvailbleSlots() {
    this.availbleSlots = this.availSlot.getAvailbleSlots();
     console.log(this.availbleSlots);
  }
}
