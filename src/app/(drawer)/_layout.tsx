/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useTheme } from '@hproinformatica/hpro-components'
import { DrawerItem, DrawerItemList } from '@react-navigation/drawer'
import { useRouter } from 'expo-router'
import { Drawer } from 'expo-router/drawer'
import {
	Platform,
	SafeAreaView,
	ScrollView,
	StatusBar,
	Text,
	View,
} from 'react-native'

/* Project */
import { useUser } from '@/contexts/user'
import { styles } from './styles'

export default function DrawerLayout() {
	/* Contexts */
	const router = useRouter()
	const theme = useTheme()
	const user = useUser()

	return (
		<>
			<Drawer
				initialRouteName={'home/index'}
				screenOptions={{
					drawerItemStyle: {
						display: 'none',
					},
					drawerActiveBackgroundColor: '#11a199cc',
					drawerActiveTintColor: '#ffffff',
					drawerInactiveBackgroundColor: 'transparent',
					drawerInactiveTintColor: 'gray',
					headerShown: false,
				}}
				drawerContent={(props) => (
					<>
						<SafeAreaView
							style={{
								backgroundColor: theme.value.secondary,
								paddingTop:
									Platform.OS === 'android' ? StatusBar.currentHeight : 0,
							}}
						/>
						<View
							style={{
								...styles.header,
								backgroundColor: theme.value.secondary,
							}}
						>
							<Text
								style={{
									...styles.title,
									color: theme.value.primaryText,
								}}
								allowFontScaling={false}
							>
								{user.data?.usrdes ?? 'Carregando...'}
							</Text>
							<Text
								style={{
									...styles.description,
									color: theme.value.primaryText,
								}}
								allowFontScaling={false}
							>
								{user.data?.empdes ?? 'Carregando...'}
							</Text>
						</View>
						<View
							style={{
								...styles.list,
								backgroundColor: theme.value.background,
							}}
						>
							<ScrollView>
								<DrawerItemList
									{...props}
									{...user}
								/>
								<DrawerItem
									label={'Configurações'}
									icon={({ color, focused, size }) => (
										<MaterialCommunityIcons
											color={color}
											name={focused ? 'cog' : 'cog-outline'}
											size={size}
										/>
									)}
									onPress={() => {
										router.push('/(settings)/settings')
									}}
								/>
							</ScrollView>
						</View>
					</>
				)}
			>
				<Drawer.Screen
					name={'home/index'}
					options={{
						title: 'Início',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'home' : 'home-outline'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'separacao'}
					options={{
						title: 'Separação',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'clipboard-list' : 'clipboard-list-outline'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'transferencia'}
					options={{
						title: 'Transferência',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'swap-horizontal' : 'swap-horizontal'}
								size={size}
							/>
						),

					}}
				/>
			</Drawer>
		</>
	)
}
