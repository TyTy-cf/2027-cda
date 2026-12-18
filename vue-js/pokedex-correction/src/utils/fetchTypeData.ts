import type { IType } from '@/interfaces/IType'
import { fetchData } from './fetchData'

export const fetchTypeData = (url: string) => fetchData<IType>(url)
