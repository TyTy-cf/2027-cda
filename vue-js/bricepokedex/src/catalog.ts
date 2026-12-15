import type { IPagination } from './Interfaces/IPagination'
import type { IPokedex } from './Interfaces/IPokedex'
import type { IPokemon } from './Interfaces/IPokemon'
import type { IType } from './Interfaces/IType'

export const api = 'https://pokeapi.co/api/v2/'
export const limit = 151

export async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal: signal ?? AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export async function loadPage(dex: string, url: string, size = limit): Promise<IPagination> {
  if (!dex) return request<IPagination>(url)
  const { pokemon_entries } = await request<IPokedex>(dex)
  const offset = Number(new URL(url).searchParams.get('offset'))
  const link = (start: number) => `${dex}?offset=${start}&limit=${size}`
  return {
    count: pokemon_entries.length,
    previous: offset > 0 ? link(offset - size) : null,
    next: offset + size < pokemon_entries.length ? link(offset + size) : null,
    results: pokemon_entries.slice(offset, offset + size).map(({ pokemon_species }) => ({
      name: pokemon_species.name,
      url: pokemon_species.url.replace('/pokemon-species/', '/pokemon/'),
    })),
  }
}

export async function loadPokemon(url: string, signal: AbortSignal): Promise<IPokemon> {
  const data = await request<Omit<IPokemon, 'types'> & { types: IType[] }>(url, signal)
  return { ...data, types: data.types.map(({ type }) => type.name) }
}
