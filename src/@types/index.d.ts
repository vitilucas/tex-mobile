export = HPro
export as namespace HPro

/* Dependencies */
import * as Notifications from 'expo-notifications'

/* Project */
import type * as Tables from '@/database/tables/types'

declare namespace HPro {
	// Types
	type bool = boolean
	type color = string
	type date = string
	type datetime = string
	type float = number
	type integer = number
	type memo = string
	type string = string
	type time = string

	type States = 'browse' | 'delete' | 'insert' | 'update'

	// Informations
	interface Server {
		address: HPro.string
		port: HPro.string
	}

	interface Sync {
		date: HPro.string
		time: HPro.string
	}

	interface User {
		cli: HPro.integer
		clides: HPro.string
		emp: HPro.integer
		empdes: HPro.string
		usr: HPro.string
		usrdes: HPro.string
		tok: HPro.string
		appcli?: HPro.string
	}

	interface Sale {
		num: HPro.string
		cli: HPro.integer
		clides: HPro.string
		dat: HPro.string
	}

	interface Itens {
		seq: HPro.integer
		mat: HPro.integer
		matdes: HPro.string
		qtd: HPro.float
		qtdsep: HPro.float
		matsal: HPro.float
	}

	interface Material {
		mat: HPro.integer
		matdes: HPro.string
		rou: HPro.string
		uni: HPro.string
	}

	interface MatIte {
		seq: HPro.integer
		qtd: HPro.float
	}

	interface Sep {
		cli: HPro.integer
		cliraz: HPro.string
		lot: HPro.string
		rol: HPro.string
		qtd: HPro.float
		_qtd: HPro.string
		vol: HPro.float
		obs: HPro.memo
		ite: HPro.integer
		mat: HPro.integer
		matdes: HPro.string
	}

	interface SepAut {
		bar: HPro.string
		lot: HPro.string
		rol: HPro.string
		_qtd: HPro.string
		qtd: HPro.float
		sal: HPro.float
		obs: HPro.memo
		ite: HPro.integer
		mat: HPro.integer
		matdes: HPro.string
	}

	interface Lote {
		num: HPro.string
		lot: HPro.string
		dis: HPro.float
	}

	interface Rolo {
		num: HPro.string
		dis: HPro.float
	}

	interface Notification {
		device: string
		expo: string
	}

	interface Local {
		cod: HPro.integer
		des: HPro.string
	}

	interface Transfer {
		bar?: HPro.string
		mat: HPro.integer
		matdes: HPro.string
		uni: HPro.string
		lot: HPro.string
		lotdis: HPro.float
		rol: HPro.string
		roldis: HPro.float
		locori?: HPro.integer
		orides: HPro.string
		sal: HPro.float
		qtd: HPro.float
		locdes: HPro.integer
		desdes?: HPro.string
	}

	/* Params */
	type ClientsParams = {
		cod?: Tables.HCLI['cod']
	}

	interface MaterialsParams {
		cod: Tables.HMAT['cod']
	}

	interface PayementsParams {
		cod: Tables.HCPA['cod']
	}

	interface PricesParams {
		emp: Tables.HTAB['emp']
		cod: Tables.HTAB['cod']
	}

	interface SalesParams {
		num: Tables.HPEV['num']
		cli: Tables.HPEV['cli']
		clides: Tables.HPEV['clides']
	}

	interface SalesItemsParams {
		emp: Tables.HIVE['emp']
		num: Tables.HIVE['num']
		seq: Tables.HIVE['seq']
	}
}
