import { Injectable } from "@angular/core";

@Injectable({'providedIn':'root'})
export class CarsRental{

getAvailbleSlots(){
  let morningTime   = "10:00 am";
  let afternoonTime = "1:00 pm";
  let eveningTime   = "5:00 pm";

    return [morningTime , afternoonTime , eveningTime];
    }
}