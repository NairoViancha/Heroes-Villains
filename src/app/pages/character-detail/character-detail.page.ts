import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, 
  IonButton, IonIcon, IonProgressBar, IonChip, IonLabel, IonBadge 
} from '@ionic/angular/standalone';
import { CharactersService } from 'src/app/core/services/characters.service';
import { StorageService } from 'src/app/core/services/storage.service';
import { Character } from 'src/app/core/models/character.model';
import { addIcons } from 'ionicons';
import { globe, skull, flash, informationCircle, heart, heartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-character-detail',
  templateUrl: './character-detail.page.html',
  styleUrls: ['./character-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, 
    IonBackButton, IonButton, IonIcon, IonProgressBar, 
    IonChip, IonLabel, IonBadge 
  ]
})
export class CharacterDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private charactersService = inject(CharactersService);
  private storageService = inject(StorageService);
  
  character: Character | undefined;
  isFavorite = false;

  constructor() {
    addIcons({ globe, skull, flash, informationCircle, heart, heartOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.charactersService.getCharacterById(id).subscribe(async char => {
        this.character = char;
        if (char) {
          this.isFavorite = await this.storageService.isFavorite(char.id);
        }
      });
    }
  }

  async toggleFavorite() {
    if (!this.character) return;

    if (this.isFavorite) {
      await this.storageService.removeFavorite(this.character.id);
      this.isFavorite = false;
    } else {
      await this.storageService.addFavorite(this.character);
      this.isFavorite = true;
    }
  }
  openWiki() {
    if (this.character?.links?.wiki) {
      window.open(this.character.links.wiki, '_blank');
    }
  }
}