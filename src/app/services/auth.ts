import { Injectable, signal} from '@angular/core';
import { Router } from '@angular/router';


// A palavra-chave "export" permite que essa interface
// seja usada em outros arquivos do projeto.
export interface User {
    // "name" é uma propriedade do tipo string (texto)
    // Armazena o nome do usuário
    name: string;
    // "email" é uma propriedade do tipo string (texto)
    // Armazena o e-mail do usuário
    email: string;
    // "password" é uma string
    // Guarda a senha do usuário
    // ⚠️ Normalmente, em aplicações reais,a senha NÃO deve ser salva em texto puro isso sao dados simulados para fins de teste
    password: string;
    // "age" é do tipo number (número)
    // Representa a idade do usuário
    age: number;
    // "favorites" é um array de strings
    // Armazena os IDs dos pokemons favoritos do usuário
  favorites: number[]; 

}
// Decorator do Angular que marca essa classe como um "service"
// Isso permite que o Angular injete essa classe em componentes
// e outros services usando Injeção de Dependência (DI)
@Injectable({
    // "providedIn: 'root'" diz que esse service:
    // - é criado automaticamente pelo Angular
    // - existe como instância única (singleton)
    // - fica disponível na aplicação inteira
    providedIn: 'root'
})
export class AuthService {
  // "currentUser" é um SIGNAL (Angular 16+)
  // Ele guarda o estado do usuário atualmente logado
  // O tipo é: User ou null (quando ninguém está logado)
  //
  // signal<User | null>(null):
  // - User | null → pode ter um usuário OU nada
  // - null inicial → começa sem usuário logado
  //
  // Signals são reativos:
  // se esse valor mudar, qualquer componente que use
  // esse signal será atualizado automaticamente
  currentUser = signal<User | null>(null);
  // Constante privada que define a chave usada
  // para salvar a LISTA de usuários no localStorage
  //
  // "private" → só pode ser usada dentro do AuthService
  // "readonly" → não pode ser alterada depois de definida
  private readonly STORAGE_KEY = 'pokedex_user';
  // Constante privada que define a chave usada
  // para salvar a SESSÃO do usuário logado
  //
  // Essa chave guarda apenas o usuário atualmente autenticado
  // permitindo manter o login mesmo após recarregar a página
  private readonly SESSION_KEY = 'pokedex_session';

  constructor(private router: Router) {
    // Ao criar o AuthService, tenta recuperar a sessão salva
    // no localStorage usando a chave SESSION_KEY
    if (typeof localStorage !== 'undefined') {
    const sessionData = localStorage.getItem(this.SESSION_KEY);
    // Verifica se existe alguma sessão salva
    if (sessionData) {
      // Converte o JSON salvo (string) de volta para objeto
      // e atualiza o signal currentUser
      //
      // Isso faz com que:
      // - o usuário continue logado
      // - o estado global de autenticação seja restaurado
      // - a aplicação saiba quem está autenticado desde o início
      this.currentUser.set(JSON.parse(sessionData));
    }
  }
}
// Método responsável por cadastrar (signup) um novo usuário
// Recebe um objeto do tipo User como parâmetro
// Retorna true se o cadastro der certo
// Retorna false se houver erro (ex: e-mail já existente)
signup(user: User): boolean {
    // Busca no localStorage a lista de usuários já cadastrados
    // Esse método normalmente retorna um array de User[]
    const users = this.getUsersFromStorage();
    // Verifica se já existe algum usuário com o mesmo e-mail
    // users.find(...) percorre a lista e:
    // - retorna o usuário encontrado
    // - ou undefined se não encontrar ninguém
    if (users.find(u => u.email === user.email)) {
      // Exibe um alerta informando que o e-mail já está em uso
      alert('Este e-mail já está registrado. Por favor, use outro.');
      // Retorna false indicando que o cadastro falhou
      return false;
    }
    // Se o e-mail NÃO existir:
    // adiciona o novo usuário ao array de usuários
    users.push(user);
     // Salva a lista atualizada de usuários no localStorage
    this.saveUsersToStorage(users);
    // Exibe mensagem de sucesso para o usuário
    alert('Cadastro realizado com sucesso! Agora você pode fazer login.');
    // Usa o Router do Angular para redirecionar
    // o usuário para a tela de login
    this.router.navigate(['/login']);
    // Retorna true indicando que o cadastro foi concluído com sucesso
    return true;
  }

login(email: string, password: string): boolean {

    const users = this.getUsersFromStorage();

    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {

      this.currentUser.set(foundUser);

      localStorage.setItem(this.SESSION_KEY, JSON.stringify(foundUser));

      this.router.navigate(['/pokedex']);

      return true;

    } else {

      alert('E-mail ou senha incorretos. Tente novamente.');

      return false;
    }
}

logout() {

    this.currentUser.set(null);

    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.SESSION_KEY);
    }

    this.router.navigate(['/login']);
}

private getUsersFromStorage(): User[] {
  if (typeof localStorage === 'undefined') return [];

  const data = localStorage.getItem(this.STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

  private saveUsersToStorage(users: User[]) {

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
    }
  }
}