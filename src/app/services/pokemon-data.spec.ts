import { TestBed } from '@angular/core/testing';

import { PokemonData } from './pokemon-data';

describe('PokemonData', () => {
  let service: PokemonData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PokemonData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
