/* Dependencies */
import { error } from '@hproinformatica/hpro-components'
import { isNull, isNullOrUndefined } from '@hproinformatica/hpro-functions'
import Constants from 'expo-constants'
import * as Device from 'expo-device'
import * as Notifications from 'expo-notifications'
import React from 'react'
import { Platform } from 'react-native'

/* Project */
import type { ContextProps, Data, Notification, ProviderProps } from './types'

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldPlaySound: true,
		shouldSetBadge: true,
		shouldShowAlert: true,
	}),
})

/* Contexts */
export const Context = React.createContext({} as ContextProps)

/* Providers */
export default function ({ children }: ProviderProps) {
	/* States */
	const [data, setData] = React.useState<Data>(null)

	/* Functions */
	function get(key: keyof Notification): string {
		if (isNull(data))
			throw 'As configurações de notificação não foram carregadas corretamente.'

		return String(data[key])
	}

	async function load(): Promise<Data> {
		let value: Data = null
		try {
			if (isNullOrUndefined(Constants.expoConfig))
				throw 'As configurações do Expo não foram definidas corretamente.'
			else if (isNullOrUndefined(Constants.expoConfig?.extra))
				throw 'As configurações do Expo não foram definidas corretamente.'
			else if (isNullOrUndefined(Constants.expoConfig?.extra?.eas))
				throw 'As configurações do Expo não foram definidas corretamente.'
			else if (isNullOrUndefined(Constants.expoConfig?.extra?.eas?.projectId))
				throw 'As configurações do Expo não foram definidas corretamente.'

			if (!Device.isDevice) {
				if (__DEV__)
					console.warn('Error: The device is not compatible with notifications')

				value = {
					device: 'Simulator',
					expo: 'Simulator',
				}
				return value
			}

			// if (Platform.OS === 'android')
			// 	Notifications.setNotificationChannelAsync('default', {
			// 		name: 'default',
			// 		importance: Notifications.AndroidImportance.MAX,
			// 		vibrationPattern: [0, 250, 250, 250],
			// 		lightColor: '#FF231F7C',
			// 		showBadge: true,
			// 	})

			// const permission = await Notifications.getPermissionsAsync()
			// if (!permission.granted) await Notifications.requestPermissionsAsync()

			// const device = await Notifications.getDevicePushTokenAsync()
			// const expo = await Notifications.getExpoPushTokenAsync({
			// 	projectId: Constants.expoConfig?.extra?.eas?.projectId,
			// })

			// value = {
			// 	device: device.data,
			// 	expo: expo.data,
			// }
		} catch (err) {
			error({
				title: 'Erro ao carregar as configurações de notificação',
				error: err,
			})
		} finally {
			setData(value)
			return value
		}
	}

	return (
		<Context.Provider value={{ data, get, load }}>{children}</Context.Provider>
	)
}

/* useContexts */
export function useNotification() {
	return React.useContext(Context)
}
