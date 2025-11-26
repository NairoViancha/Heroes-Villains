export interface PowerStats {
  intelligence: number;
  strength: number;
  speed: number;
}

export interface CharacterLinks {
  wiki: string;
}

export interface Character {
  id: string;
  name: string;
  aliases: string[];
  universe: 'Marvel' | 'DC' | 'Miraculous' | 'Invincible' ;
  affiliation: 'Héroe' | 'Villano' | 'Neutral';
  powerStats: PowerStats;
  powers: string[];
  weaknesses: string[];
  firstAppearance: number;
  rating: number;
  image: string;
  links?: CharacterLinks; 
}