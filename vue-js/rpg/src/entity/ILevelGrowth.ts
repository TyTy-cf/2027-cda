import type {IStats} from "@/entity/IStats.ts";

// Bonus appliqué quand le niveau atteint est un multiple de `every`
export interface ILevelMilestone {
  every: number;
  bonus: Partial<IStats>;
}

export interface ILevelGrowth {
  // Gains appliqués à chaque montée de niveau
  everyLevel: Partial<IStats>;
  // Gains ponctuels (paliers)
  milestones: ILevelMilestone[];
  // Points de vie rendus à chaque montée de niveau
  heal: number;
}
