import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// --- INTERFACES COMPLETAS ---

// Um ajudante simples, pois quase tudo na API é { name: "...", url: "..." }
export interface NamedAPIResource {
  name: string;
  url: string;
}

// Interface que representa a resposta da API
// ao buscar uma LISTA de pokémons
//
// Essa interface descreve exatamente
// o formato do JSON retornado pela API
export interface PokemonListResponse {
  // "count" indica o TOTAL de pokémons disponíveis na API
  // Exemplo: 1302
  count: number;
  // "next" contém a URL da PRÓXIMA página de resultados
  // Pode ser:
  // - uma string com a URL
  // - null, se não existir próxima página
  next: string | null;
  // "previous" contém a URL da PÁGINA ANTERIOR
  // Pode ser:
  // - uma string com a URL
  // - null, se estiver na primeira página
  previous: string | null;
  // "results" é um array de recursos simples da API
  // Cada item contém apenas:
  // - name (nome do pokémon)
  // - url (link para os detalhes)
  //
  // NamedAPIResource[] reaproveita a interface
  // criada anteriormente para manter o código limpo
  results: NamedAPIResource[];
}

// 2. Detalhes COMPLETOS do Pokémon
export interface PokemonDetail {
  id: number;
  name: string;
  base_experience: number;
  height: number; // Altura
  is_default: boolean;
  order: number;
  weight: number; // Peso
  location_area_encounters: string;
  
  // Habilidades (ex: Overgrow, Blaze)
  abilities: {
    is_hidden: boolean;
    slot: number;
    ability: NamedAPIResource;
  }[];

  // Sons do Pokemon (Novo na API)
  cries: {
    latest: string;
    legacy: string;
  };

  // Em quais jogos ele aparece
  game_indices: {
    game_index: number;
    version: NamedAPIResource;
  }[];

  // Itens que ele pode estar segurando
  held_items: {
    item: NamedAPIResource;
    version_details: {
      rarity: number;
      version: NamedAPIResource;
    }[];
  }[];

  // Lista GIGANTE de movimentos
  moves: {
    move: NamedAPIResource;
    version_group_details: {
      level_learned_at: number;
      move_learn_method: NamedAPIResource;
      version_group: NamedAPIResource;
    }[];
  }[];

  // Para qual espécie ele pertence
  species: NamedAPIResource;

  // As imagens
  sprites: {
    front_default: string;
    front_shiny: string;
    front_female: string | null;
    front_shiny_female: string | null;
    back_default: string;
    back_shiny: string;
    back_female: string | null;
    back_shiny_female: string | null;
    other: {
      'official-artwork': {
        front_default: string;
        front_shiny: string;
      };
      home: {
        front_default: string;
        front_shiny: string;
      };
      showdown: {
        front_default: string;
        front_shiny: string;
      }
    };
  };

  // Estatísticas de Batalha (HP, Attack, Defense, Speed...)
  stats: {
    base_stat: number;
    effort: number;
    stat: NamedAPIResource;
  }[];

  // Tipos (Fire, Water, Poison...)
  types: {
    slot: number;
    type: NamedAPIResource;
  }[];
}
// Marca essa classe como um SERVICE do Angular
// permitindo que ela seja injetada em componentes e outros services
@Injectable({
  // "providedIn: 'root'" faz com que:
  // - o service seja criado automaticamente
  // - exista apenas UMA instância (singleton)
  // - esteja disponível em toda a aplicação
  providedIn: 'root'
})
export class PokemonDataService {
  // URL base da PokéAPI
  // Evita repetição e facilita manutenção
  private readonly API_URL = 'https://pokeapi.co/api/v2';
  // Injeta o HttpClient no service
  // Ele é responsável por fazer requisições HTTP (GET, POST, etc)
  constructor(private http: HttpClient) { }

   /**
    * Obtém a lista de Pokémon de forma PAGINADA
    *
    * limit → quantidade de pokémons por página
    * offset → a partir de qual posição começar
    *
    * Retorna um Observable com o formato
    * definido pela interface PokemonListResponse
    */
  getPokemonList(limit: number = 100, offset: number = 0): Observable<PokemonListResponse> {
    // Faz uma requisição GET para:
    // https://pokeapi.co/api/v2/pokemon?limit=100&offset=0
    //
    // <PokemonListResponse> informa ao TypeScript
    // qual é o formato esperado da resposta
    return this.http.get<PokemonListResponse>(`${this.API_URL}/pokemon?limit=${limit}&offset=${offset}`);
  }
   /**
    * Obtém TODOS os detalhes de um Pokémon específico
    *
    * nameOrId pode ser:
    * - o nome do pokémon (ex: "pikachu")
    * - ou o ID numérico (ex: 25)
    *
    * Retorna um Observable com o formato
    * definido pela interface PokemonDetail
    */
  getPokemonDetail(nameOrId: string | number): Observable<PokemonDetail> {
    // Faz uma requisição GET para:
    // https://pokeapi.co/api/v2/pokemon/pikachu
    // ou
    // https://pokeapi.co/api/v2/pokemon/25
    return this.http.get<PokemonDetail>(`${this.API_URL}/pokemon/${nameOrId}`);
  }
}