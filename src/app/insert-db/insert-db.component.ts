import { Component,OnInit } from '@angular/core';
import { ConServiceService } from '../con-service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-insert-db',
  imports: [FormsModule],
  templateUrl: './insert-db.component.html',
  styleUrl: './insert-db.component.css'
})
export class InsertDBComponent {
  userData = {name:'',age:0,addr:'',email:'',uname:'',password:''};
  selectedFile: File | null = null;
  RegResponse: string ='';

  constructor(public rest: ConServiceService){}
  ngOnInit(): void{
  }
  adduserdata(): void{
    if(this.selectedFile){
      this.rest.createUser(this.userData, this.selectedFile)
      .subscribe(response => {
      this .RegResponse = response.message;
      });
    }
  }
  onFileSelected(event: any): void{
    this.selectedFile = event.target.files[0];
  }
}
