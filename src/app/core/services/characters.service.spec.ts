import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CharactersService } from './characters.service';
import { Character } from '../models/character.model';

describe('CharactersService', () => {
  let service: CharactersService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule], 
      providers: [CharactersService]
    });
    service = TestBed.inject(CharactersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); 
  });

  // PRUEBA 1: El servicio debe crearse
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // PRUEBA 2: Debe retornar la lista de personajes
  it('should retrieve all characters from JSON', () => {
    const mockCharacters: Character[] = [
      { id: '1', name: 'Test Hero', universe: 'Original', affiliation: 'Héroe' } as any
    ];

    service.getAllCharacters().subscribe(chars => {
      expect(chars.length).toBe(1);
      expect(chars[0].name).toBe('Test Hero');
    });

    const req = httpMock.expectOne('assets/data/characters.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockCharacters); 
  });

  // PRUEBA 3: Debe encontrar un personaje por ID
  it('should find a character by ID', () => {
    const mockCharacters: Character[] = [
      { id: 'batman', name: 'Batman', universe: 'DC' } as any,
      { id: 'joker', name: 'Joker', universe: 'DC' } as any
    ];

    service.getCharacterById('batman').subscribe(char => {
      expect(char).toBeTruthy();
      expect(char?.name).toBe('Batman');
    });

    const req = httpMock.expectOne('assets/data/characters.json');
    req.flush(mockCharacters);
  });
});