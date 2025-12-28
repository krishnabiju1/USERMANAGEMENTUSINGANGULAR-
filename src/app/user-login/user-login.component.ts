import { Component } from '@angular/core';
import { ConServiceService } from '../con-service.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-login',
  imports: [FormsModule],
  templateUrl: './user-login.component.html',
  styleUrl: './user-login.component.css'
})
export class UserLoginComponent {
logData={uname:'', password:''};
loginResponse: string ='';

constructor(private ser: ConServiceService,private router: Router) { }

onLogin() {
  this.ser.login(this.logData)
  .subscribe(response => {
    //this.loginResponse = response.message
    const uid= response?.userId;
    if(uid==undefined)
    {
      this.loginResponse = response.message
    }
    else
    {
      this.router.navigate(['/userprofile',uid]);
    }
  },
  (error) => {this.loginResponse = error }
  );
}
}
