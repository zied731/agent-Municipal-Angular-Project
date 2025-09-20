import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {DataService} from '../../services/data.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login-form-component.html',
  styleUrls: ['./login-form-component.css']
})
export class LoginFormComponent {
  email = '';
  password = '';
  error = '';
  loading = false;
  showPassword = false;

  constructor(private router: Router, private dataService: DataService) {}

  login() {
    this.error = '';

    if (!this.email || !this.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;

    setTimeout(() => {
      const user = this.dataService.login(this.email, this.password);

      if (user) {
        this.router.navigate(['/dashboard']);
      } else {
        this.error = 'Email ou mot de passe incorrect';
      }

      this.loading = false;
    }, 500);
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
