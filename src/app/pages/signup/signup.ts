import { Component, inject } from '@angular/core';
// Importa o Router para navegação programática
import { Router, RouterLink } from '@angular/router';
// Importa o AuthService para lidar com autenticação
import { AuthService } from '../../services/auth';  

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private authService = inject(AuthService);
  handleSignup(name: string, email: string, password: string, age: string) {

    if(!name || !email || !password || !age) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    const newUser  = { 
      name: name, 
      email: email, 
      password: password, 
      age: Number(age), 
      favorites: [] 
    };
    this.authService.signup(newUser);
  }
}
