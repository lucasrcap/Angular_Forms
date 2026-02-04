import { Component } from '@angular/core';

import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [LoginComponent, SignupComponent],
})
export class AppComponent {}


// two main ways to handle forms:
//template-driven: easy to get started/ implementing more complex logic and forms can be tricky
//reactive: setup requieres more verbose code/ handling more complex forms can be easier

