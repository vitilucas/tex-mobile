/* Dependencies */
import { Loader } from '@hproinformatica/hpro-components'
import React from 'react'

/* Projects */
import type { ContextProps, Data, ProviderProps } from './types'

/* Contexts */
export const Context = React.createContext({} as ContextProps)

/* Providers */
export default function ({ children }: ProviderProps) {
	/* States */
	const [value, setValue] = React.useState<Data>(false)

	return (
		<Context.Provider value={{ value, setValue }}>
			<Loader visible={value} />
			{children}
		</Context.Provider>
	)
}

/* useContexts */
export function useLoading() {
	return React.useContext(Context)
}
