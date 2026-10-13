/* Dependencies */
import * as SQLite from 'expo-sqlite'

export type Databases = {
	[key: string]: SQLite.SQLiteDatabase
}

export interface Execute {
	success: boolean
	message: string
}

export type Options = {
	withTransaction?: boolean
}

export interface Select<T> {
	success: boolean
	message: string
	content: T[]
}
export interface Task {
	query: string
	args?: any[] | SQLite.SQLiteBindParams
}

export type Query = string | Task

export type Queries = Query | Query[]
