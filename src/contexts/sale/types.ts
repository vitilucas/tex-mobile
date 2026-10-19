export type Data = Sale | null
export type Sale = HPro.Sale

export interface ContextProps {
	check: (value: Data) => boolean
	data: Data
	get: <T extends keyof Sale>(key: T) => string
	load: () => Promise<Data>
	remove: () => Promise<void>
	save: (value: Sale) => Promise<void>
}

export interface ProviderProps {
	children: React.ReactNode
}
