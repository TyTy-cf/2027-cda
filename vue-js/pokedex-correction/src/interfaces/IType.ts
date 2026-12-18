import type { IApi } from '@/interfaces/IApi.ts'

export interface IType extends IApi {
  sprites: {
    'generation-ix': { 'scarlet-violet': { name_icon: string | null } }
  }
}
