import { HttpClient } from '@angular/common/http';
import { Component, Inject, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-login',
  imports: [FormsModule,],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: any = {
    "userName": "",
    "password": ""
  }

  constructor(private http: HttpClient, private router: Router) { }

  login() {
    this.http.post(environment.API_URL + "login", this.loginObj).subscribe({
      next: (response: any) => {
        if (response.result) {
          alert("EMP login Successfuly!");
          this.router.navigateByUrl("/admin/dashboard");
        }
        else {
          alert(response.massage);
        }
      },
      error: (err: any) => {
        alert("API url error...!")
      }
    })
  }

  
}
