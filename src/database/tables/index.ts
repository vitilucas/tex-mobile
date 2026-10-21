/* Dependencies */
import { Table } from '@hproinformatica/hpro-db'

/* Project */
import type {
	HCLI,
	HCLP,
	HCPA,
	HIVE,
	HMAT,
	HMUI,
	HPCE,
	HPEV,
	HPRE,
	HTAB,
	HTAC,
	HUFS,
	HSYS,
	HNAT,
	HEMPPER
} from './types'

export const TSys = new Table<HSYS>('hsys')
.addField({ name: 'usr', defs: { type: 'text', size: 10 } })
.addField({ name: 'var', defs: { type: 'text', size: 20 } })
.addField({ name: 'des', defs: { type: 'text', size: 70 } })
.addField({ name: 'val', defs: { type: 'text', size: 200 } })
.addIndex({
	name: 'hsys_primary',
	fields: [{ name: 'var' }, { name: 'usr' }],
	primary: true,
	unique: true,
})

export const TCli = new Table<HCLI>('hcli')
	.addField({ name: 'cod', defs: { type: 'integer' }, required: true })
	.addField({ name: 'raz', defs: { type: 'text', size: 40 }, required: true })
	.addField({ name: 'fan', defs: { type: 'text', size: 40 } })
	.addField({ name: 'cad', defs: { type: 'text', size: 10 }, required: true })
	.addField({ name: 'cep', defs: { type: 'text', size: 10 } })
	.addField({ name: 'est', defs: { type: 'text', size: 2 }, required: true })
	.addField({ name: 'cid', defs: { type: 'text', size: 32 }, required: true })
	.addField({ name: 'bai', defs: { type: 'text', size: 30 } })
	.addField({ name: 'end', defs: { type: 'text', size: 40 } })
	.addField({ name: 'coe', defs: { type: 'text', size: 40 } })
	.addField({ name: 'nue', defs: { type: 'text', size: 10 } })
	.addField({ name: 'tel', defs: { type: 'text', size: 30 } })
	.addField({ name: 'cel', defs: { type: 'text', size: 30 } })
	.addField({ name: 'pes', defs: { type: 'text', size: 8 }, required: true })
	.addField({ name: 'cpf', defs: { type: 'text', size: 11 } })
	.addField({ name: 'cpj', defs: { type: 'text', size: 14 } })
	.addField({ name: 'cpx', defs: { type: 'text', size: 18 } })
	.addField({ name: 'nat', defs: { type: 'integer' }})

	.addIndex({
		name: 'hcli_primary',
		fields: [{ name: 'cod' }],
		primary: true,
		unique: true,
	})

export const TClp = new Table<HCLP>('hclp')
	.addField({ name: 'emp', defs: { type: 'integer' }, required: true })
	.addField({ name: 'cli', defs: { type: 'integer' }, required: true })
	.addField({ name: 'mat', defs: { type: 'integer' }, required: true })

	.addField({ name: 'pve', defs: { type: 'float' } })
	.addField({ name: 'ini', defs: { type: 'text', size: 10 } })
	.addField({ name: 'fim', defs: { type: 'text', size: 10 } })
	.addIndex({
		name: 'hclp_primary',
		fields: [{ name: 'emp' }, { name: 'cli' }, { name: 'mat' }],
		primary: true,
		unique: true,
	})

export const TCpa = new Table<HCPA>('hcpa')
	.addField({ name: 'cod', defs: { type: 'integer' } })
	.addField({ name: 'des', defs: { type: 'text', size: 40 } })
	.addField({ name: 'aju', defs: { type: 'text', size: 12 } })
	.addField({ name: 'lib', defs: { type: 'text', size:  3 } })
    .addField({ name: 'ope', defs: { type: 'text', size:  6 } })
	.addField({ name: 'ref', defs: { type: 'text', size:  8 } })

	.addField({ name: 'num', defs: { type: 'integer' } })
	.addField({ name: 'd01', defs: { type: 'integer' } })
	.addField({ name: 'd02', defs: { type: 'integer' } })
	.addField({ name: 'd03', defs: { type: 'integer' } })
	.addField({ name: 'd04', defs: { type: 'integer' } })
	.addField({ name: 'd05', defs: { type: 'integer' } })
	.addField({ name: 'd06', defs: { type: 'integer' } })
	.addField({ name: 'd07', defs: { type: 'integer' } })
	.addField({ name: 'd08', defs: { type: 'integer' } })
	.addField({ name: 'd09', defs: { type: 'integer' } })
	.addField({ name: 'd10', defs: { type: 'integer' } })
	.addField({ name: 'd11', defs: { type: 'integer' } })
	.addField({ name: 'd12', defs: { type: 'integer' } })
	.addField({ name: 'd13', defs: { type: 'integer' } })
	.addField({ name: 'd14', defs: { type: 'integer' } })
	.addField({ name: 'd15', defs: { type: 'integer' } })
	.addField({ name: 'd16', defs: { type: 'integer' } })
	.addField({ name: 'd17', defs: { type: 'integer' } })
	.addField({ name: 'd18', defs: { type: 'integer' } })
	.addField({ name: 'd19', defs: { type: 'integer' } })
	.addField({ name: 'd20', defs: { type: 'integer' } })
	.addField({ name: 'd21', defs: { type: 'integer' } })
	.addField({ name: 'd22', defs: { type: 'integer' } })
	.addField({ name: 'd23', defs: { type: 'integer' } })
	.addField({ name: 'd24', defs: { type: 'integer' } })

	.addField({ name: 'esp', defs: { type: 'text', size:  3 } })

	.addField({ name: 'p01', defs: { type: 'float' } })
	.addField({ name: 'p02', defs: { type: 'float' } })
	.addField({ name: 'p03', defs: { type: 'float' } })
	.addField({ name: 'p04', defs: { type: 'float' } })
	.addField({ name: 'p05', defs: { type: 'float' } })
	.addField({ name: 'p06', defs: { type: 'float' } })
	.addField({ name: 'p07', defs: { type: 'float' } })
	.addField({ name: 'p08', defs: { type: 'float' } })
	.addField({ name: 'p09', defs: { type: 'float' } })
	.addField({ name: 'p10', defs: { type: 'float' } })
	.addField({ name: 'p11', defs: { type: 'float' } })
	.addField({ name: 'p12', defs: { type: 'float' } })
	.addField({ name: 'p13', defs: { type: 'float' } })
	.addField({ name: 'p14', defs: { type: 'float' } })
	.addField({ name: 'p15', defs: { type: 'float' } })
	.addField({ name: 'p16', defs: { type: 'float' } })
	.addField({ name: 'p17', defs: { type: 'float' } })
	.addField({ name: 'p18', defs: { type: 'float' } })
	.addField({ name: 'p19', defs: { type: 'float' } })
	.addField({ name: 'p20', defs: { type: 'float' } })
	.addField({ name: 'p21', defs: { type: 'float' } })
	.addField({ name: 'p22', defs: { type: 'float' } })
	.addField({ name: 'p23', defs: { type: 'float' } })
	.addField({ name: 'p24', defs: { type: 'float' } })

	.addIndex({
		name: 'hcpa_primary',
		fields: [{ name: 'cod' }],
		primary: true,
		unique: true,
	})

export const TIve = new Table<HIVE>('hive')
	.addField({ name: 'emp', defs: { type: 'integer' }, required: true })
	.addField({ name: 'num', defs: { type: 'text', size: 9 }, required: true })
	.addField({ name: 'seq', defs: { type: 'integer' }, required: true })

	.addField({ name: 'pre', defs: { type: 'float' } })
	.addField({ name: 'tab', defs: { type: 'integer' } })
	.addField({ name: 'qtd', defs: { type: 'float' } })
	.addField({ name: 'sal', defs: { type: 'float' } })
	.addField({ name: 'dsc', defs: { type: 'float' } })
	.addField({ name: 'tot', defs: { type: 'float' } })
	
	.addField({ name: 'mat', defs: { type: 'integer' } })
	.addField({ name: 'matdes', defs: { type: 'text', size: 120 } })
	.addField({ name: 'matref', defs: { type: 'text', size: 20 } })
	.addField({ name: 'matuni', defs: { type: 'text', size: 3 } })
	.addField({ name: 'matsal', defs: { type: 'float' } })

	.addIndex({
		name: 'hive_primary',
		fields: [{ name: 'emp' }, { name: 'num' }, { name: 'seq' }],
		primary: true,
		unique: true,
	})

export const TMat = new Table<HMAT>('hmat')
	.addField({ name: 'cod', defs: { type: 'integer' }, required: true })
	.addField({ name: 'des', defs: { type: 'text', size: 120 }, required: true })
	.addField({ name: 'ref', defs: { type: 'text', size: 20 } })
	.addField({ name: 'uni', defs: { type: 'text', size: 3 } })
	.addField({ name: 'sal', defs: { type: 'float' } })
	.addIndex({
		name: 'hmat_primary',
		fields: [{ name: 'cod' }],
		primary: true,
		unique: true,
	})

export const TMui = new Table<HMUI>('hmui')
	.addField({ name: 'cod', defs: { type: 'text', size: 7 }, required: true })
	.addField({ name: 'uf', defs: { type: 'text', size: 2 }, required: true })
	.addField({ name: 'cid', defs: { type: 'text', size: 40 }, required: true })
	.addIndex({
		name: 'hcid_primary',
		fields: [{ name: 'cod' }],
		primary: true,
		unique: true,
	})

export const TPce = new Table<HPCE>('hpce')
	.addField({ name: 'emp', defs: { type: 'integer' }, required: true })
	.addField({ name: 'tab', defs: { type: 'integer' }, required: true })
	.addField({ name: 'mat', defs: { type: 'integer' }, required: true })
	.addField({ name: 'est', defs: { type: 'text', size: 2 }, required: true })
	.addField({ name: 'fob', defs: { type: 'float' } })
	.addField({ name: 'cifcap', defs: { type: 'float' } })
	.addField({ name: 'cifint', defs: { type: 'float' } })
	.addIndex({
		name: 'hpce_primary',
		fields: [
			{ name: 'emp' },
			{ name: 'tab' },
			{ name: 'mat' },
			{ name: 'est' },
		],
		primary: true,
		unique: true,
	})

export const TPev = new Table<HPEV>('hpev')
	.addField({ name: 'emp', defs: { type: 'integer' }, required: true })
	.addField({
		name: 'num',
		defs: { type: 'text', size: 9, default: 'PV000000' },
		required: true,
	})
	.addField({ name: 'dat', defs: { type: 'text', size: 10 } })
	.addField({ name: 'fco', defs: { type: 'text', size: 12 } })
	.addField({ name: 'ori', defs: { type: 'text', size:  8 } })
	.addField({ name: 'empraz', defs: { type: 'text', size: 40 } })
	.addField({ name: 'obs', defs: { type: 'blob' } })
	.addField({ name: 'hor', defs: { type: 'text', size: 5 } })
	.addField({ name: 'tot', defs: { type: 'float' } })
	.addField({ name: 'cli', defs: { type: 'integer' }, required: true })
	.addField({ name: 'clides', defs: { type: 'text', size: 40 } })
	.addField({ name: 'ven', defs: { type: 'integer' }})
	.addField({ name: 'vendes', defs: { type: 'text', size: 40 } })
	.addField({ name: 'cpa', defs: { type: 'integer' } })
	.addField({ name: 'cpades', defs: { type: 'text', size: 40 } })
	.addField({ name: 'cpaesp', defs: { type: 'text', size: 3 } })
	.addField({ name: 'tab', defs: { type: 'integer' } })
	.addField({ name: 'tabdes', defs: { type: 'text', size: 40 } })
	.addField({ name: 'sit', defs: { type: 'text', size: 9 } })
	.addIndex({
		name: 'hpev_primary',
		fields: [{ name: 'emp' }, { name: 'num' }],
		primary: true,
		unique: true,
	})

export const TPre = new Table<HPRE>('hpre')
	.addField({ name: 'emp', defs: { type: 'integer' }, required: true })
	.addField({ name: 'mat', defs: { type: 'integer' }, required: true })
	.addField({ name: 'pve', defs: { type: 'float' } })
	.addIndex({
		name: 'hpre_primary',
		fields: [{ name: 'emp' }, { name: 'mat' }],
		primary: true,
		unique: true,
	})

export const TTab = new Table<HTAB>('htab')
	.addField({ name: 'cod', defs: { type: 'integer' }, required: true })
	.addField({ name: 'des', defs: { type: 'text', size: 40 } })
	.addField({ name: 'ide', defs: { type: 'text', size: 10 } })
	.addField({ name: 'var', defs: { type: 'text', size: 10 } })
	.addField({ name: 'ini', defs: { type: 'text', size: 10 } })
	.addField({ name: 'fim', defs: { type: 'text', size: 10 } })
	.addField({ name: 'emp', defs: { type: 'integer' }, required: true })
	.addField({ name: 'per', defs: { type: 'float' } })
	.addIndex({
		name: 'htab_primary',
		fields: [{ name: 'cod' }],
		primary: true,
		unique: true,
	})

export const TTac = new Table<HTAC>('htac')
	.addField({ name: 'cli', defs: { type: 'integer' }, required: true })
	.addField({ name: 'tab', defs: { type: 'integer' }, required: true })
	.addField({ name: 'emp', defs: { type: 'integer' }, required: true })
	.addField({ name: 'des', defs: { type: 'text', size: 40 }, required: true })
	.addIndex({
		name: 'htac_primary',
		fields: [{ name: 'cli' }, { name: 'tab' }],
		primary: true,
		unique: true,
	})

export const TUfs = new Table<HUFS>('hufs')
	.addField({ name: 'sig', defs: { type: 'text', size: 2 }, required: true })
	.addField({ name: 'nom', defs: { type: 'text', size: 30 }, required: true })
	.addIndex({
		name: 'hufs_primary',
		fields: [{ name: 'sig' }],
		primary: true,
		unique: true,
	})

export const TNat = new Table<HNAT>('hnat')
   .addField({ name: 'cod', defs: { type: 'integer' }, required: true })
   .addField({ name: 'des', defs: { type: 'text', size: 40 } })
   .addIndex({
	name: 'hnat_primary',
	fields: [{ name: 'cod' }],
	primary: true,
	unique: true,
})

export const TEmpPer = new Table<HEMPPER>('hempper')
   .addField({ name: 'cod', defs: { type: 'integer' }, required: true })
   .addField({ name: 'raz', defs: { type: 'text', size: 40 } })
   .addIndex({
	name: 'hempper_primary',
	fields: [{ name: 'cod' }],
	primary: true,
	unique: true,
})

export default {
	TCli,
	TClp,
	TNat,
	TCpa,
	TIve,
	TMat,
	TMui,
	TPce,
	TPev,
	TPre,
	TTab,
	TTac,
	TUfs,
    TSys,
	TEmpPer,
	[Symbol.iterator]() {
		const tables = Object.values(this)
		let index = 0

		return {
			next(): {
				value: Table
				done: boolean
			} {
				return {
					value: tables[index++],
					done: index > tables.length,
				}
			},
		}
	},
}
