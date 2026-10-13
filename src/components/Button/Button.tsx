/* Dependencies */
import React from 'react'

/* Project */
import Button from '../../../lib/components/Button'
// import { styles } from './styles'
import type * as Types from './types'

export default function (props: Types.ButtonProps) {
	return (
		<>
			<Button {...props}></Button>
		</>
	)
}
