import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Character } from '../models/character.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private FAVORITES_KEY = 'my_favorites';

  constructor() { }

  // Guardar un personaje
  async addFavorite(character: Character): Promise<void> {
    const favorites = await this.getFavorites();
    // Evitar duplicados
    if (!favorites.find(c => c.id === character.id)) {
      favorites.push(character);
      await this.saveList(favorites);
    }
  }

  // Eliminar un personaje
  async removeFavorite(characterId: string): Promise<void> {
    let favorites = await this.getFavorites();
    favorites = favorites.filter(c => c.id !== characterId);
    await this.saveList(favorites);
  }

  // Verificar si ya es favorito (para pintar el corazón lleno o vacío)
  async isFavorite(characterId: string): Promise<boolean> {
    const favorites = await this.getFavorites();
    return favorites.some(c => c.id === characterId);
  }

  // Obtener toda la lista
  async getFavorites(): Promise<Character[]> {
    const { value } = await Preferences.get({ key: this.FAVORITES_KEY });
    return value ? JSON.parse(value) : [];
  }

  // Método privado auxiliar para escribir en memoria
  private async saveList(list: Character[]): Promise<void> {
    await Preferences.set({
      key: this.FAVORITES_KEY,
      value: JSON.stringify(list)
    });
  }
}