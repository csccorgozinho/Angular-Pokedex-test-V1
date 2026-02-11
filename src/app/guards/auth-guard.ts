// Importa a função inject do Angular
// Ela permite injetar dependências fora de classes
// (muito usada em guards funcionais)
import { inject } from "@angular/core";
// Importa o tipo CanActivateFn
// Ele define uma função que decide
// se uma rota pode ou não ser acessada
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../services/auth";
// Guard que PROTEGE rotas privadas
// Exemplo de uso: /pokedex
export const authGuard: CanActivateFn = (route, state) => {
    // Injeta o AuthService
    // Permite acessar o usuário logado
    const authService = inject(AuthService);
    // Injeta o Router
    // Usado para redirecionar o usuário
    const router = inject(Router);
    // Verifica se existe um usuário logado
    // authService.currentUser() retorna:
    // - User → se estiver logado
    // - null → se não estiver logado
    if (authService.currentUser()) {
        return true; // Permite acesso à rota
    } else {
        // Usuário NÃO autenticado:
        // redireciona para a tela de login
        router.navigate(['/login']);
        return false; // Bloqueia acesso à rota
    }
};
// Guard que PROTEGE rotas públicas
// Exemplo de uso: /login ou /signup
export const publicGuard: CanActivateFn = (route, state) => {
    // Injeta o AuthService
    const authService = inject(AuthService);
    // Injeta o Router
    const router = inject(Router);
    // Verifica se o usuário JÁ está logado
    if (authService.currentUser()) {
        // Se já estiver logado:
        // redireciona para a página principal
        router.navigate(['/pokedex']);
        // Bloqueia o acesso à rota pública
        return false;
    } else {
        // Usuário NÃO logado:
        // permite acesso à rota pública
        return true;
    }
};