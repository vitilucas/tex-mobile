/* Dependencies */
import { post } from '@hproinformatica/hpro-functions'

/* Project */
import type { ContextProps } from '@/contexts/user/types'
import { execute, select } from '@/database/execute'
import { structure } from '@/database/structure'
import D from '@/database/tables'
import type {
	HCLI,
	HCLP,
	HCPA,
	HEMPPER,
	HIVE,
	HMAT,
	HMUI,
	HNAT,
	HPCE,
	HPEV,
	HPRE,
	HSYS,
	HTAB,
	HTAC,
	HUFS,
	// HSUCCOC,
	// HREC
} from '@/database/tables/types'
import { Table } from '@hproinformatica/hpro-db'
import { alert } from '@hproinformatica/hpro-components'
import { Queries } from '../execute/types'

interface Data {
	hcli: HCLI[]
	hpev: (HPEV & { items: HIVE[] })[]
}

interface Response {
	hcli: HCLI[]
	hclp: HCLP[]
	hcpa: HCPA[]
	hnat: HNAT[]
	hive: HIVE[]
	hmat: HMAT[]
	hmui: HMUI[]
	hpce: HPCE[]
	hpev: HPEV[]
	hpre: HPRE[]
	htab: HTAB[]
	htac: HTAC[]
	hufs: HUFS[]
	hsys: HSYS[]
	// hsuccoc: HSUCCOC[]
	// hrec: HREC[]
	hempper: HEMPPER[]
	user: HPro.User
}

export async function synchronize(user?: ContextProps): Promise<void> {
	const data: Data = {
		hcli: [],
		hpev: [],
	}

	// Get all new clients
	let bVerify = true
	const hcli = await select<HCLI>(D.TCli.select())

	if (!hcli.success) {
		if (hcli.message.includes('no such table')) {
			bVerify = false
		} else throw hcli.message
	} else {
		for (const cli of hcli.content) data.hcli.push(cli)
	}

	// Get all new sales
	if (bVerify) {
		const hpev = await select<HPEV>(D.TPev.select({ }))

		if (!hpev.success) throw hpev.message

		for (const pev of hpev.content) {
			const hive = await select<HIVE>(
				D.TIve.select({
					emp: pev.emp,
					num: pev.num,
					//new: true,
				}),
			)
			data.hpev.push({
				...pev,
				items: hive.content,
			})
		}
	}

	const token = user?.get('tok')
	if (!token) {
		return
	}

	const response = await post<Response>('$sync', {
		tok: token,
		...data,
	})

	if (!response.success) throw response.message

	await structure()

	if (response.content?.user && user) {
		await user.save(response.content.user)
	}

	// Iterate through response content properties and insert into respective tables
	await Promise.all([
		insertIntoTable(D.TCli, response.content?.hcli),
		//insertIntoTable(D.TClp, response.content?.hclp),
		//insertIntoTable(D.TNat, response.content?.hnat),
		insertIntoTable(D.TCpa, response.content?.hcpa),
		insertIntoTable(D.TIve, response.content?.hive),
		insertIntoTable(D.TMat, response.content?.hmat),
		insertIntoTable(D.TMui, response.content?.hmui),
		//insertIntoTable(D.TPce, response.content?.hpce),
		insertIntoTable(D.TPev, response.content?.hpev),
		insertIntoTable(D.TPre, response.content?.hpre),
		insertIntoTable(D.TTab, response.content?.htab),
		insertIntoTable(D.TUfs, response.content?.hufs),
		insertIntoTable(D.TSys, response.content?.hsys),
		insertIntoTable(D.TTac, response.content?.htac),
		// insertIntoTable(D.TSuccoc, response.content?.hsuccoc),
		// insertIntoTable(D.TRec, response.content?.hrec)
		//insertIntoTable(D.TEmpPer, response.content?.hempper),
	])
}

async function prepareInsert(table: Table, content: any[] = []): Promise<Queries | null> {
	if (!content || content.length === 0) {
		return null
	}
	//Get the fields name of table, ex: cod;num;des
	const columnsName = Object.keys(content[0]);
	const columnsNameJoined = columnsName.join(', ');
	//Return the table values as a array, ex: ['123','250004','pedido de venda']
	const columnsValues = content.flatMap(record => columnsName.map(colunm => record[colunm]));

	const placeHolders = content.map(() =>
		`(${columnsName.map(() => '?').join(', ')})`
	).join(', ');

	const insertQuery = `INSERT INTO ${table.name} (${columnsNameJoined}) VALUES ${placeHolders}`;

	return { query: insertQuery, args: columnsValues }

}

async function insertIntoTable(table: Table, content: any[] = []) {

		if(!content.length) {
			return false
		}

	//Get the number os columns and max lines on the insert, SqlLite max support is 500
	const numberOfColumns = Object.keys(content[0]).length
	const containerLinesNumber = Math.floor(600 / numberOfColumns);

	for (let i = 0; i < content.length; i+=containerLinesNumber) {

		//Separe content in chunks to not overload sqlLite commands -> Max : 999 values
		const containerContent = content.slice(i, i + containerLinesNumber);

		const formatedInsert = await prepareInsert(table, containerContent);

		if (formatedInsert !== null) {
			const result = await execute(formatedInsert);
			if (!result.success) {
				throw result.message
			}
		}

	}

}

