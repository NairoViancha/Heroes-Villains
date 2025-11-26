import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';
import { Preferences } from '@capacitor/preferences';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StorageService]
    });
    service = TestBed.inject(StorageService);


    spyOn(Preferences, 'get').and.returnValue(Promise.resolve({ value: '[]' }));
    spyOn(Preferences, 'set').and.returnValue(Promise.resolve());
  });

  // PRUEBA 1: Que el servicio exista
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // PRUEBA 2: Que retorne falso si no es favorito
  it('should return false if character is not favorite', async () => {
    const isFav = await service.isFavorite('999');
    expect(isFav).toBeFalse();
  });
});