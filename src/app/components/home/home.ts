import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

constructor(private route:Router){}


addemployepage(){
  this.route.navigate(["/newemployee"]);
}
employeespage(){
  this.route.navigate(["/employees"]);
}
}
