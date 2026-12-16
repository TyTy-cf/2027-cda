import type { IPagination } from './Interfaces/IPagination'
import type { IPokedex } from './Interfaces/IPokedex'
import type { IPokemon } from './Interfaces/IPokemon'
import type { IType } from './Interfaces/IType'

export const api = 'https://pokeapi.co/api/v2/'
const pageSize = 151
export const firstPage = api + 'pokemon?limit=' + pageSize

export async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal: signal ?? AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export async function loadIndex(dex: string): Promise<IPagination> {
  if (!dex) {
    const index = await request<IPagination>(api + 'pokemon?limit=1000')
    while (index.next) {
      const more = await request<IPagination>(index.next)
      index.results.push(...more.results)
      index.next = more.next
    }
    return index
  }
  const { pokemon_entries } = await request<IPokedex>(dex)
  return {
    count: pokemon_entries.length,
    previous: null,
    next: null,
    results: pokemon_entries.map(({ pokemon_species }) => ({
      name: pokemon_species.name,
      url: pokemon_species.url.replace('/pokemon-species/', '/pokemon/'),
    })),
  }
}

export async function loadPage(dex: string, url: string): Promise<IPagination> {
  if (!dex) return request<IPagination>(url)

  // Named Pokédexes return the complete list in regional order.
  const { count, results } = await loadIndex(dex)
  const offset = Number(new URL(url).searchParams.get('offset'))
  const link = (start: number) => `${dex}?offset=${start}`
  return {
    count,
    previous: offset > 0 ? link(offset - pageSize) : null,
    next: offset + pageSize < count ? link(offset + pageSize) : null,
    results: results.slice(offset, offset + pageSize),
  }
}

export async function loadPokemon(url: string, signal: AbortSignal): Promise<IPokemon> {
  const data = await request<Omit<IPokemon, 'types'> & { types: IType[] }>(url, signal)
  return { ...data, types: data.types.map(({ type }) => type.name) }
}
