
export interface IStats {
  lifePoint: number;
  attackMin: number;
  attackMax: number;
  defense: number;
  criticalStrikeChance: number;
  criticalStrikePercent: number;
  // Chance (%) d'ignorer la défense de la cible
  pierceChance: number;
  // Chance (%) de réduire les dégâts reçus de blockAmount
  blockChance: number;
  blockAmount: number;
}
