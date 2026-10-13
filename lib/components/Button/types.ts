/* Dependencies */
import type { PropsWithChildren } from 'react'
import type { StyleProp, TextStyle, ViewStyle } from 'react-native'

export interface ButtonProps extends PropsWithChildren<{}> {
	/**
	 * Disables the button.
	 * - When the button is disabled, events are not dispatched.
	 * @default false
	 */
	disabled?: boolean
	/**
	 * Defines the contaniner styles.
	 * - The default colors are defined by the theme.
	 */
	style?: StyleProp<ViewStyle>
	/**
	 * Dispatches when the button is pressed.
	 * - If the button is disabled, the event is not dispatched.
	 * @default undefined
	 */
	onPress?: () => void
}
