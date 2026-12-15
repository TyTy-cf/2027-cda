import type { INamedResource } from './INamedResource'

export interface IResult {
  count: number
  next: string | null
  previous: string | null
  results: INamedResource[]
}