import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonCard, 
  IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonList, IonBadge, IonSearchbar, IonSelect, IonSelectOption,
  IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { CharactersService } from '../core/services/characters.service';
import { Character } from '../core/models/character.model';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterModule, 
    IonHeader, IonToolbar, IonTitle, IonContent, IonCard, 
    IonCardHeader, IonCardTitle, IonCardSubtitle, 
    IonList, IonBadge, IonSearchbar, IonSelect, IonSelectOption,
    IonGrid, IonRow, IonCol
  ],
})
export class Tab1Page implements OnInit {
  private charactersService = inject(CharactersService);

  allCharacters: Character[] = [];
  filteredCharacters: Character[] = [];

  searchTerm: string = '';
  filterUniverse: string = 'All';
  filterAffiliation: string = 'All';
  sortBy: string = 'name_asc'; 

  constructor() {}

  ngOnInit() {
    this.charactersService.getAllCharacters().subscribe({
      next: (data) => {
        this.allCharacters = data;
        this.applyFilters(); 
      }
    });
  }

  applyFilters() {

    let result = this.allCharacters.filter(char => {
      const term = this.searchTerm.toLowerCase();
      const matchesSearch = char.name.toLowerCase().includes(term) || 
                            char.aliases.some(alias => alias.toLowerCase().includes(term));
      const matchesUniverse = this.filterUniverse === 'All' || char.universe === this.filterUniverse;
      const matchesAffiliation = this.filterAffiliation === 'All' || char.affiliation === this.filterAffiliation;

      return matchesSearch && matchesUniverse && matchesAffiliation;
    });

    result = result.sort((a, b) => {
      if (this.sortBy === 'name_asc') {
        return a.name.localeCompare(b.name);
      } else if (this.sortBy === 'name_desc') {
        return b.name.localeCompare(a.name);
      } else if (this.sortBy === 'power') {

        return b.rating - a.rating;
      }
      return 0;
    });

    this.filteredCharacters = result;
  }

  onSearchChange(event: any) {
    this.searchTerm = event.detail.value || '';
    this.applyFilters();
  }

  onUniverseChange(event: any) {
    this.filterUniverse = event.detail.value;
    this.applyFilters();
  }

  onAffiliationChange(event: any) {
    this.filterAffiliation = event.detail.value;
    this.applyFilters();
  }


  onSortChange(event: any) {
    this.sortBy = event.detail.value;
    this.applyFilters();
  }
}