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
				// initialRouteName={'/(separacao)/index'}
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
							>
								{user.data?.usrdes ?? 'Carregando...'}
							</Text>
							<Text
								style={{
									...styles.description,
									color: theme.value.primaryText,
								}}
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
								{/* <DrawerItem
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
								/> */}
							</ScrollView>
						</View>
					</>
				)}
			>
			<Drawer.Screen
				name={'(separacao)'}
				options={{
					title: 'Separação',
					drawerItemStyle: {
						display: 'flex',
					},
					drawerIcon: ({ color, focused, size }) => (
						<MaterialCommunityIcons
							color={color}
							name={focused ? 'check' : 'check-outline'}
							size={size}
						/>
					),
				}}
			/>
				{/* <Drawer.Screen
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
					name={'(sales)'}
					options={{
						title: 'Pedidos de venda',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'cart' : 'cart-outline'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'(history)'}
					options={{
						title: 'Histórico de vendas',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'check' : 'check-outline'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'(clients)'}
					options={{
						title: 'Clientes',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'account-group' : 'account-group-outline'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'materials/index'}
					options={{
						title: 'Produtos',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'cube' : 'cube-outline'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'prices/index'}
					options={{
						title: 'Tabelas de preços',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'table' : 'table'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'payments/index'}
					options={{
						title: 'Cond. pagamento',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'currency-usd' : 'currency-usd'}
								size={size}
							/>
						),
					}}
				/> */}

				{/* <Drawer.Screen
					name={'cities/index'}
					options={{
						title: 'Cidades',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'city-variant' : 'city-variant-outline'}
								size={size}
							/>
						),
					}}
				/>
				<Drawer.Screen
					name={'states/index'}
					options={{
						title: 'Estados',
						drawerItemStyle: {
							display: 'flex',
						},
						drawerIcon: ({ color, focused, size }) => (
							<MaterialCommunityIcons
								color={color}
								name={focused ? 'map-marker' : 'map-marker-outline'}
								size={size}
							/>
						),
					}}
				/> */}
			</Drawer>
		</>
	)
}
