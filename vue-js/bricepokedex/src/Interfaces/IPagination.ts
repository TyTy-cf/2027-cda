import type { INamedResource } from './INamedResource'

export interface IPagination<T = INamedResource> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}
