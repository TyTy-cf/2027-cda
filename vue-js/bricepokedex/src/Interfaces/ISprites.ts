export interface IFrontSprites {
  front_default: string | null
  front_shiny?: string | null
}
export interface ISprites {
  other: { 'official-artwork': IFrontSprites }
  versions?: Record<string, Record<string, IFrontSprites>>
}
