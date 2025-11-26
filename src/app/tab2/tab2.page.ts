import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonGrid, IonRow, IonCol, 
  IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, 
  IonBadge, IonIcon, IonButton 
} from '@ionic/angular/standalone';
import { StorageService } from '../core/services/storage.service';
import { Character } from '../core/models/character.model';
import { addIcons } from 'ionicons';
import { heartDislike, trash } from 'ionicons/icons'; 

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterModule, 
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonGrid, IonRow, IonCol,
    IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, 
    IonBadge, IonIcon, IonButton
  ]
})
export class Tab2Page {
  private storageService = inject(StorageService);
  
  favorites: Character[] = [];

  constructor() {
    addIcons({ heartDislike, trash });
  }

  async ionViewWillEnter() {
    await this.loadFavorites();
  }

  async loadFavorites() {
    this.favorites = await this.storageService.getFavorites();
  }

 
  async removeFavorite(event: Event, id: string) {
    event.stopPropagation(); 
    event.preventDefault();
    
    await this.storageService.removeFavorite(id);
    await this.loadFavorites(); 
  }
}