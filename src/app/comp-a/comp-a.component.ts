import { Component } from '@angular/core';
import { RentalServices } from '../rental.service';



@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {

  btnclick(){
      alert("hi👋,Haji");
  }

  carsList:string[]=[];
constructor(public carService:RentalServices){
     
}

getCarsList(){
  this.carsList= this.carService.getCarsList();
 console.log(this.carsList);
}


paymentTranscation(){
  let amount= "3500rs";
  this.carService.paymentDetails(amount);
}
}
