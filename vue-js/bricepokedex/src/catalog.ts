import type { IPagination } from './Interfaces/IPagination'
import type { IPokedex } from './Interfaces/IPokedex'
import type { IPokemon } from './Interfaces/IPokemon'
import type { IType } from './Interfaces/IType'

export const api = 'https://pokeapi.co/api/v2/'
const ends = [151, 251, 386, 493, 649, 721, 809, 905, 1025]
const regionalPageSize = 151
export function isNational(dex: string) {
  return !dex || /\/pokedex\/(1|national)\/?$/.test(dex)
}

export function pageNumber(dex: string, offset: number) {
  return isNational(dex)
    ? ends.findIndex((end) => offset < end) + 1
    : Math.floor(offset / regionalPageSize) + 1
}

export function pageCount(dex: string, count: number) {
  return isNational(dex) ? ends.length : Math.ceil(count / regionalPageSize)
}

function pageBounds(dex: string, number: number) {
  const national = isNational(dex)
  const offset = national ? (ends[number - 2] ?? 0) : (number - 1) * regionalPageSize
  const size = national ? (ends[number - 1] ?? offset) - offset : regionalPageSize
  return { offset, size }
}
export function pageUrl(dex: string, number: number) {
  const { offset, size } = pageBounds(dex, number)
  return (dex || api + 'pokemon') + '?offset=' + offset + '&limit=' + size
}

export async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal: signal ?? AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export async function loadIndex(dex: string): Promise<IPagination> {
  if (!dex) {
    const index = await request<IPagination>(api + 'pokemon?limit=' + ends.at(-1))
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
  const offset = Number(new URL(url).searchParams.get('offset'))
  const current = pageNumber(dex, offset)
  const { size } = pageBounds(dex, current)
  const data = dex ? await loadIndex(dex) : await request<IPagination>(url)
  const count = isNational(dex) ? Math.min(data.count, ends.at(-1)!) : data.count
  return {
    count,
    previous: current > 1 ? pageUrl(dex, current - 1) : null,
    next: current < pageCount(dex, count) ? pageUrl(dex, current + 1) : null,
    results: dex ? data.results.slice(offset, offset + size) : data.results,
  }
}

export async function loadPokemon(url: string, signal: AbortSignal): Promise<IPokemon> {
  const data = await request<Omit<IPokemon, 'types'> & { types: IType[] }>(url, signal)
  return { ...data, types: data.types.map(({ type }) => type.name) }
}
