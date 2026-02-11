import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-recovery',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './recovery.html',
  styleUrl: './recovery.css',
})
export class Recovery {
  private authService = inject(AuthService);

  // Simula a recuperação de senha
  // Em um app real, mandaria um e-mail com link de redefinição
  handleRecovery(email: string) {
    if (!email) {
      alert('Por favor, digite seu e-mail!');
      return;
    }

    // Busca o usuário no localStorage para verificar se existe
    const users = JSON.parse(localStorage.getItem('pokedex_user') || '[]');
    const found = users.find((u: any) => u.email === email);

    if (found) {
      // Mostra a senha (APENAS para fins de estudo, nunca faça isso em produção!)
      alert(`Sua senha é: ${found.password}\n\n⚠️ Em um app real, enviaríamos um e-mail de recuperação.`);
    } else {
      alert('E-mail não encontrado. Verifique se digitou corretamente.');
    }
  }
}
