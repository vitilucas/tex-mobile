/* Dependencies */
import React from 'react'
import { StyleSheet, TouchableHighlight } from 'react-native'
import { useTheme } from '@hproinformatica/hpro-components'

/* Project */
import { styles } from './styles'
import type * as Types from './types'

export default function (props: Types.ButtonProps) {

	/* Contexts */
	const theme = useTheme()

	const style = StyleSheet.flatten([
		{
			backgroundColor: theme.value.primary
		},
		styles.container,
		props.style
	])

	return (<>
		<TouchableHighlight
			underlayColor={theme.value.secondary}
			disabled={props.disabled}
			onPress={props.onPress}
			style={style}>
			<>
				{props.children
					? props.children
					: null}
			</>
		</TouchableHighlight>
	</>)
}
