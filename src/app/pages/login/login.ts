import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; // Para poder usar o link no HTML
import { AuthService } from '../../services/auth';

// Importa o decorator Component do Angular
// Ele transforma essa classe em um componente visual
@Component({
  // Nome da tag HTML que representa esse componente
  // Exemplo de uso: <app-login></app-login>
  selector: 'app-login',
  // Indica que esse componente é STANDALONE
  // Ou seja, ele não depende de um NgModule
  standalone: true,
  // Lista de funcionalidades que esse componente usa
  // RouterLink permite navegação via template (routerLink="/login")
  imports: [RouterLink],
  // Caminho do arquivo HTML do componente
  templateUrl: './login.html',
  // Caminho do arquivo CSS do componente
  styleUrl: './login.css',
})


export class Login { 
  // Injeta o AuthService usando a função inject()
  // Esse service controla login, logout e estado do usuário
  private authService = inject(AuthService);
  // Método chamado quando o usuário tenta fazer login
  // Recebe o e-mail e a senha digitados no formulário
  handleLogin(email: string, password: string) {
    // Chama o método login do AuthService
    // A validação e a navegação acontecem dentro do service
    this.authService.login(email, password);
  }
}