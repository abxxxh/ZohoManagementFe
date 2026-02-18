import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Zohoservice } from '../../shared/zohoservice';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employees',
  imports: [CommonModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class Employees implements OnInit {
  Employees:any[]=[];
     constructor(private toastr: ToastrService,private http:Zohoservice,private route:Router , private cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    this.loadAllProducts();
    
  }

     loadAllProducts(){
      this.http.getAllUsers().subscribe({
       next:(data)=>{
        this.Employees=data.data;
         console.log(data)
         this.cdr.detectChanges()

       },error:(e)=>{
           console.log(e)
       },
     })
     }

addemployepage(){
  this.route.navigate(["/newemployee"]);
}
editemployee(id:number){
  this.route.navigate([`/newemployee/${id}`])
}
deleteemp(id: number) {
  if (!confirm('Are you sure you want to delete this employee?')) {
    return;
  }

  this.http.deleteUser(id).subscribe({
    next: () => {
      this.toastr.success('Employee deleted successfully');
      this.loadAllProducts();   // refresh table
    },
    error: () => {
      this.toastr.error('Failed to delete employee');
    }
  });
}

}
