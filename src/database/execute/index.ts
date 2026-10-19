import { isArray, isObject, isString } from '@hproinformatica/hpro-functions'
import * as SQLite from 'expo-sqlite'

import type {
	Databases,
	Execute,
	Options,
	Queries,
	Select,
	Task,
} from './types'

var databases: Databases = {}

export async function execute(
	queries: Queries,
	options: Options = {},
): Promise<Execute> {
	const { withTransaction = false } = options

	const tasks: Task[] = []
	if (isArray(queries))
		for (const query of queries) {
			if (isObject(query)) tasks.push({ query: query.query, args: query.args })
			else tasks.push({ query: query, args: [] })
		}
	else if (isObject(queries))
		tasks.push({ query: queries.query, args: queries.args })
	else if (isString(queries)) tasks.push({ query: queries, args: [] })

	async function taskAsync(DB: SQLite.SQLiteDatabase) {
		const promises: Array<Promise<void> | Promise<SQLite.SQLiteRunResult>> = []
		for (let { query, args } of tasks) {
			if (args?.length === 0) {
				promises.push(DB.execAsync(query))
				continue
			}
			promises.push(DB.runAsync(query, args ?? []))
		}

		await Promise.all(promises)
	}

	return new Promise(async (resolve) => {
		const result: Execute = {
			success: false,
			message: 'Unknown error',
		}

		const DB = await openDatabase()
		try {
			if (withTransaction)
				await DB.withTransactionAsync(async () => await taskAsync(DB))
			else await taskAsync(DB)

			result.success = true
			result.message = 'OK'
		} catch (error: any) {
			result.message = error.message
		} finally {
			resolve(result)
		}
	})
}

export async function openDatabase(
	name: string = 'hpro',
): Promise<SQLite.SQLiteDatabase> {
	if (databases[name]) return databases[name]

	databases[name] = await SQLite.openDatabaseAsync(`${name}.db`)
	return databases[name]
}

export async function select<T = any>(query: string): Promise<Select<T>> {
	try {
		const DB = await openDatabase()
		const data = await DB.getAllAsync(query)
		 return {
			success : true,
			content : data as T[],
			message : 'OK'
		 }
	} catch (error : any) {
		return {
			success : false,
			message: error.message,
			content: []
		}
	}
}
