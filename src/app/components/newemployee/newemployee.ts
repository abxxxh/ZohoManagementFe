import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Zohoservice } from '../../shared/zohoservice';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-newemployee',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './newemployee.html',
  styleUrl: './newemployee.css',
})
export class Newemployee implements OnInit {
  formstate!: FormGroup;
  Id:number|null=null;

  constructor(private fb: FormBuilder,private rt:Router,private toastr: ToastrService,private routeval:ActivatedRoute,private htt:Zohoservice) {
    this.formstate = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      role: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(1)]],
    });
    this.Id = Number(this.routeval.snapshot.paramMap.get('id'));
    // this.Id=this.routeval.snapshot.ParaMap.get("id")
    console.log(this.Id)
  }
  ngOnInit(): void {
     if(this.Id){
       this.loadGuestData(this.Id);
  }
  }
  
 

  loadGuestData(id:number){
     this. htt.getUsersById(id).subscribe({
      next:(d)=>{
             this.formstate.patchValue({
              name:d.data.name,
              role:d.data.role,
              salary:d.data.salary
             })
              this.toastr.success('Employee data loaded');
            //  console.log(d,"updatee....")
      },error:(e)=>{
        this.toastr.error('Error loading employee data');
      }
     })

  }


  
  





  onSubmit() {
    const guestData=this.formstate.value;
    if (this.formstate.valid) {
        if(this.Id){
          this.htt.UpdateaUser(this.Id,guestData).subscribe({
            next:(data:any)=>{
                  this.toastr.success('Employee updated successfully');
                    this.rt.navigate(['/employees'])
                    console.log(data,"updatedfinalvalue....")
                 
            },error:(e)=>{
              this.toastr.error('Error while updating employee');
            }
          })  

        }else{
            this.htt.addNewUser(guestData).subscribe({
              next:(data:any)=>{
                 this.toastr.success('Employee added successfully');
                  this.rt.navigate(['/employees'])
              },error:()=>{
                this.toastr.error('Error while adding employee');
              }
            })
                  }
    } else {
      this.toastr.warning('Please fill all required fields correctly');
      return;
    }
  }








   
}