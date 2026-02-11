import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PokemonDataService, PokemonDetail } from '../../services/pokemon-data';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites {
  public authService = inject(AuthService);
  private pokemonService = inject(PokemonDataService);

  // Lista de pokemons favoritos com detalhes completos
  favoritePokemonList = signal<PokemonDetail[]>([]);

  // Modal de detalhes (igual ao da Pokedex)
  selectedPokemon = signal<PokemonDetail | null>(null);

  constructor() {
    this.carregarFavoritos();
  }

  carregarFavoritos() {
    const user = this.authService.currentUser();
    if (!user || !user.favorites || user.favorites.length === 0) {
      this.favoritePokemonList.set([]);
      return;
    }

    // Para cada ID favorito, busca os detalhes na API
    const detalhes: PokemonDetail[] = [];
    let carregados = 0;

    user.favorites.forEach(id => {
      this.pokemonService.getPokemonDetail(id).subscribe({
        next: (pokemon) => {
          detalhes.push(pokemon);
          carregados++;
          // Quando todos carregaram, atualiza a lista
          if (carregados === user.favorites.length) {
            // Ordena pelo ID para ficar organizado
            detalhes.sort((a, b) => a.id - b.id);
            this.favoritePokemonList.set(detalhes);
          }
        },
        error: () => {
          carregados++;
        }
      });
    });
  }

  // Remove favorito e atualiza a tela
  removerFavorito(event: Event, pokemonId: number) {
    event.stopPropagation();
    const user = this.authService.currentUser();
    if (user) {
      user.favorites = user.favorites.filter(id => id !== pokemonId);
      localStorage.setItem('pokedex_users', JSON.stringify([user]));
      localStorage.setItem('pokedex_session', JSON.stringify(user));
      // Remove da lista visual sem recarregar da API
      this.favoritePokemonList.update(list => list.filter(p => p.id !== pokemonId));
    }
  }

  // Abre modal de detalhes
  abrirDetalhes(pokemon: PokemonDetail) {
    this.selectedPokemon.set(pokemon);
  }

  fecharDetalhes() {
    this.selectedPokemon.set(null);
  }

  // Funções auxiliares (mesmas da Pokedex)
  getBigImage(details: PokemonDetail | null): string {
    if (!details) return '';
    return details.sprites.other?.['official-artwork']?.front_default || details.sprites.front_default;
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

  playCry(url: string) {
    if (!url) return;
    const audio = new Audio(url);
    audio.volume = 0.5;
    audio.play();
  }
}
