/* Dependencies */
import {
	Container,
	useColors,
	useTheme,
} from '@hproinformatica/hpro-components'
import { useFocusEffect, useRouter } from 'expo-router'
import React, { useCallback } from 'react'
import { Text, View } from 'react-native'

/*  Project */
import { useNotification } from '@/contexts/notification'
import { useServer } from '@/contexts/server'
import { useUser } from '@/contexts/user'
import COLORS from '../constants/colors'
import { styles } from './styles'

export default function Root() {
	/* Contexts */
	const colors = useColors()
	const notification = useNotification()
	const router = useRouter()
	const server = useServer()
	const theme = useTheme()
	const user = useUser()

	/* Effects */
	useFocusEffect(
		useCallback(() => {
			onProcess()
		}, []),
	)

	/* Functions */
	async function onProcess() {
		// Load colors
		colors.setValue(COLORS)

		// Load theme
		theme.setValue({
			background: COLORS.WHITE,
			backgroundText: COLORS.BLACK,
			disabled: COLORS.GRAY,
			foreground: COLORS.GRAY_LIGHT,
			foregroundText: COLORS.GRAY_DARK,
			primary: COLORS.CYAN,
			primaryText: COLORS.WHITE,
			secondary: COLORS.CYAN_DARK,
			secondaryText: COLORS.GRAY,
		})

		// Load notifications
		await notification.load()

		// Load server
		const _server = await server.load()
		if (!server.check(_server)) return router.replace('/(settings)/server')

		// Load user
		const _user = await user.load()
		if (!user.check(_user)) return router.replace('/(auth)/login')

		// Redirect to separacao
		router.replace('/(drawer)/separacao/(separacao)')
	}

	return (
		<>
			<Container>
				<View
					style={{
						...styles.container,
						backgroundColor: theme.value.primary,
					}}
				>
					<Text
						style={{
							...styles.message,
							color: theme.value.primaryText,
						}}
						allowFontScaling={false}
					>
						{'Aguarde enquanto carregamos as infomações...'}
					</Text>
					<Text
						style={{
							...styles.hpro,
							color: theme.value.primaryText,
						}}
						allowFontScaling={false}
					>
						{'HPro Informática'}
					</Text>
				</View>
			</Container>
		</>
	)
}
