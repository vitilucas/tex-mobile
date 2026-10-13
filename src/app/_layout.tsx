/* Dependencies */
import { ColorsProvider, ThemeProvider } from '@hproinformatica/hpro-components'
import { Slot } from 'expo-router'
import React from 'react'
import { Platform, StatusBar, View } from 'react-native'

/*  Project */
import LoadingProvider from '@/contexts/loading'
import NotificationProvider from '@/contexts/notification'
import ServerProvider from '@/contexts/server'
import SyncProvider from '@/contexts/sync'
import UserProvider from '@/contexts/user'

export default function LayoutRoot() {
	return (
		<View style={{
			backgroundColor: '#03A696',
			flex: 1,
			paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0
		}}>
			<LoadingProvider>
				<ServerProvider>
					<NotificationProvider>
						<SyncProvider>
							<UserProvider>
								<ColorsProvider>
									<ThemeProvider>
										<Slot />
									</ThemeProvider>
								</ColorsProvider>
							</UserProvider>
						</SyncProvider>
					</NotificationProvider>
				</ServerProvider>
			</LoadingProvider>
		</View>
	)
}
