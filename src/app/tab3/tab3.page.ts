import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonList, IonItem, IonLabel, IonToggle, IonIcon, IonNote 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { moon, text, language, informationCircle } from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonList, IonItem, IonLabel, IonToggle, IonIcon, IonNote
  ],
})
export class Tab3Page {

  constructor() {
    addIcons({ moon, text, language, informationCircle });
  }

  // Función para cambiar el tema
  toggleTheme(event: any) {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
 
    if (event.detail.checked) {
      document.body.setAttribute('color-theme', 'dark');
      document.body.classList.add('dark'); 
    } else {
      document.body.setAttribute('color-theme', 'light');
      document.body.classList.remove('dark');
    }
  }
}