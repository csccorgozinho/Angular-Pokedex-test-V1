import { Component, inject, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { RouterLink } from '@angular/router';
import { PokemonDataService, PokemonListResponse, PokemonDetail } from '../../services/pokemon-data';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css'
})
export class Pokedex { 
  private pokemonService = inject(PokemonDataService);
  public authService = inject(AuthService);
  
  pokemonList = signal<any[]>([]); 
  limit = 50; 
  offset = 0; 
  selectedPokemon = signal<PokemonDetail | null>(null);

  constructor() {
    this.carregarPokemons();
  }

  carregarPokemons() {
    this.pokemonService.getPokemonList(this.limit, this.offset).subscribe({
      next: (resp) => this.pokemonList.set(resp.results),
      error: (err) => console.error(err)
    });
  }

  // --- SOLUÇÃO 1: Função Segura para Imagem Grande ---
  // Isso evita erros no HTML tentando acessar ['official-artwork']
  getBigImage(details: PokemonDetail | null): string {
    if (!details) return '';
    // Tenta pegar a artwork oficial, se falhar, pega a padrão
    return details.sprites.other?.['official-artwork']?.front_default || details.sprites.front_default;
  }

  // --- SOLUÇÃO 2: Verificar se favoritos existe antes de usar ---
  isFavorite(pokemonUrl: string): boolean {
    const id = Number(this.getPokemonId(pokemonUrl));
    const user = this.authService.currentUser();
    
    // Se user.favorites não existir (usuário antigo), retorna false e não quebra
    if (!user || !user.favorites) return false;
    
    return user.favorites.includes(id);
  }

  toggleFavorite(event: Event, pokemonUrl: string) {
    event.stopPropagation();
    
    const id = Number(this.getPokemonId(pokemonUrl));
    const user = this.authService.currentUser();

    if (user) {
      // GARANTIA: Se favorites não existir, cria um array vazio agora
      if (!user.favorites) { user.favorites = []; }

      if (user.favorites.includes(id)) {
        user.favorites = user.favorites.filter(favId => favId !== id);
      } else {
        user.favorites.push(id);
      }

      // Salva a atualização
      localStorage.setItem('pokedex_users', JSON.stringify([user]));
      localStorage.setItem('pokedex_session', JSON.stringify(user));
    }
  }

  // --- RESTANTE DAS FUNÇÕES (Mantive igual) ---
  playCry(url: string) {
    if (!url) return; // Segurança caso a API não mande som
    const audio = new Audio(url);
    audio.volume = 0.5;
    audio.play();
  }

  getTypeColor(type: string): string {
    const colors: any = {
      fire: '#F08030', water: '#6890F0', grass: '#78C850', electric: '#F8D030',
      ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0', ground: '#E0C068',
      flying: '#A890F0', psychic: '#F85888', bug: '#A8B820', rock: '#B8A038',
      ghost: '#705898', dragon: '#7038F8', steel: '#B8B8D0', fairy: '#EE99AC',
      normal: '#A8A878'
    };
    return colors[type] || '#A8A878';
  }

  proximaPagina() {
    this.offset += this.limit;
    this.carregarPokemons();
  }

  paginaAnterior() {
    if (this.offset >= this.limit) {
        this.offset -= this.limit;
        this.carregarPokemons();
    }
  }

  abrirDetalhes(nomeOuId: string) {
    this.pokemonService.getPokemonDetail(nomeOuId).subscribe({
        next: (detalhes) => this.selectedPokemon.set(detalhes),
        error: () => alert('Erro ao carregar')
    });
  }

  fecharDetalhes() {
    this.selectedPokemon.set(null);
  }

  getPokemonId(url: string): string {
    const partes = url.split('/');
    return partes[partes.length - 2];
  }

  getPokemonImage(url: string): string {
    const id = this.getPokemonId(url);
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }

  fazerLogout() {
    this.authService.logout();
  }
}