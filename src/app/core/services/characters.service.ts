import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Character } from '../models/character.model';

@Injectable({
  providedIn: 'root'
})
export class CharactersService {
  // Inyección moderna de dependencias
  private http = inject(HttpClient);
  
  // Ruta a nuestro mock data local
  private dataUrl = 'assets/data/characters.json';

  constructor() { }


  getAllCharacters(): Observable<Character[]> {
    return this.http.get<Character[]>(this.dataUrl);
  }

 
  getCharacterById(id: string): Observable<Character | undefined> {
    return this.getAllCharacters().pipe(
      map(characters => characters.find(char => char.id === id))
    );
  }
}