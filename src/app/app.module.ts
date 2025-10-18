import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import{ RentalServices }  from './rental.service';
import { CompAComponent } from './comp-a/comp-a.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CompBComponent } from './comp-b/comp-b.component';

@NgModule({
  declarations: [
    AppComponent,
    CompAComponent,
    CompBComponent,
   
  ],
  imports: [
    BrowserModule,
    NgbModule
  ],
  providers: [RentalServices],
  bootstrap: [AppComponent]
})
export class AppModule { }
