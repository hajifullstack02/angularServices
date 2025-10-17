import { EventEmitter, Injectable } from "@angular/core";


@Injectable()
export class RentalServices{
    getCarsList(){
        return ["a/c SmallCar","a/c LargeCar","Non a/c SmallCar"," a/c LargeCar"]
    }


    PaymentMessenger =new EventEmitter<string>();

    paymentDetails(amount:string){
        this.PaymentMessenger.emit(amount);
    }
}