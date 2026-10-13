/* Project */
import { execute } from '@/database/execute'
import D from '@/database/tables'

export async function structure() {
	const sql = []

	for (const table of D) {
		sql.push(`drop table if exists ${table.name}`)
		sql.push(table.create())
	}
	await execute(sql, { withTransaction: true })
}
