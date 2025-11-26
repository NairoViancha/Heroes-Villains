import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { CharacterDetailPage } from './character-detail.page';

describe('CharacterDetailPage', () => {
  let component: CharacterDetailPage;
  let fixture: ComponentFixture<CharacterDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterDetailPage, HttpClientTestingModule], 
      providers: [
        // simulacion de la url con 'batman'
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => 'batman' } } }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});