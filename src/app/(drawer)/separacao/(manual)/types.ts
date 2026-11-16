/* Project */
import type { HPEV } from '@/database/tables/types'

export type Data = HPEV

export interface OnPrepare {
	emp: HPro.integer
	num: HPro.string
}