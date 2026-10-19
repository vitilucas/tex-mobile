/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
	Container,
	Separator,
	alert,
	confirm,
	error,
	useColors,
	useTheme,
} from '@hproinformatica/hpro-components'
import {
	get,
	isNull,
	isNullOrUndefined,
	post,
} from '@hproinformatica/hpro-functions'
import { useRouter } from 'expo-router'
import React from 'react'
import { ScrollView, Text, TouchableHighlight, View } from 'react-native'

/* Project */
import { useLoading } from '@/contexts/loading'
import { useServer } from '@/contexts/server'
import { useSync } from '@/contexts/sync'
import { useUser } from '@/contexts/user'
import { synchronize } from '@/database/sync'
import { styles } from './styles'

export default function SettingsSettings() {
	/* Contexts */
	const colors = useColors()
	const loading = useLoading()
	const router = useRouter()
	const server = useServer()
	const sync = useSync()
	const theme = useTheme()
	const user = useUser()

	function onAbout() {
		router.push('/(settings)/system')
	}

	async function onLogout() {
		if (
			!(await confirm({
				title: 'Deseja realmente sair?',
				message:
					'Você será desconectado e todas as suas informações não sincronizadas serão perdidas.',
				negativeText: 'Cancelar',
				positiveText: 'Sair',
			}))
		) {
			return
		}

		loading.setValue(true)
		try {
			await post('$auth_logout', {
				tok: user.get('tok'),
			})

			await user.remove()
			await sync.remove()

			router.replace('/(auth)/login')
		} catch (err) {
			error({
				title: 'Erro ao sair do aplicativo',
				error: err,
			})
		} finally {
			loading.setValue(false)
		}
	}

	function onServer() {
		router.push('/(settings)/server')
	}

	async function onSync() {
		if (
			!(await confirm({
				title: 'Deseja realmente sincronizar?',
				message:
					'Todos os dados pendentes serão enviados para o servidor e novos dados serão baixados.',
				negativeText: 'Cancelar',
				positiveText: 'Sincronizar',
			}))
		) {
			return
		}

		loading.setValue(true)
		try {
			await synchronize(user)

			await sync.save({
				date: new Date().toLocaleDateString(),
				time: new Date().toLocaleTimeString(),
			})

			alert({
				title: 'Sucesso!',
				message: 'Dados sincronizados com sucesso.',
			})
		} catch (err) {
			error({
				title: 'Erro ao sincronizar os dados',
				error: err,
			})
		} finally {
			loading.setValue(false)
		}
	}

	async function onTest() {
		if (isNull(server.data))
			return alert({
				title: 'Servidor não configurado!',
				message: 'Antes de testar a conexão, configure o endereço do servidor.',
			})

		if (
			!(await confirm({
				title: 'Deseja realmente testar a conexão?',
				message:
					'O aplicativo tentará se conectar ao servidor e verificar se o mesmo está funcionando corretamente.',
				negativeText: 'Cancelar',
				positiveText: 'Testar',
			}))
		) {
			return
		}

		loading.setValue(true)
		try {
			const response = await get<string>('$test')

			if (!response.success)
				return alert({
					title: 'Erro ao testar conexão',
					message: response.message,
				})

			if (!isNullOrUndefined(response.content))
				if (response.content === 'OK')
					return alert({
						title: 'Sucesso!',
						message: 'Conexão com o servidor estabelecida com sucesso.',
					})

			alert({
				title: 'Erro ao testar conexão',
				message: 'O servidor não respondeu corretamente.',
			})
		} finally {
			loading.setValue(false)
		}
	}

	return (
		<>
			<Container
				title={'Configurações'}
				icon={
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'chevron-left'}
						size={30}
						onPress={() => {
							router.back()
						}}
					/>
				}
			>
				<ScrollView>
					<TouchableHighlight
						underlayColor={'rgba(0, 0, 0, 0.12)'}
						onPress={onServer}
						style={styles.item}
					>
						<View>
							<Text style={styles.title}>{'Configurações do servidor'}</Text>
							<Text style={styles.detail}>
								{'Configurar o endereço e porta do servidor.'}
							</Text>
						</View>
					</TouchableHighlight>
					<Separator />
					<TouchableHighlight
						underlayColor={'rgba(0, 0, 0, 0.12)'}
						onPress={onTest}
						style={styles.item}
					>
						<View>
							<Text style={styles.title}>{'Testar conexão'}</Text>
							<Text style={styles.detail}>
								{'Realizar teste de conexão com o servidor.'}
							</Text>
						</View>
					</TouchableHighlight>
					<Separator />
					<TouchableHighlight
						underlayColor={'rgba(0, 0, 0, 0.12)'}
						onPress={onAbout}
						style={styles.item}
					>
						<View>
							<Text style={styles.title}>{'Sobre o sistema'}</Text>
							<Text style={styles.detail}>
								{`Informações sobre o sistema.`}
							</Text>
						</View>
					</TouchableHighlight>
					{/* <Separator />
					<TouchableHighlight
						underlayColor={'rgba(0, 0, 0, 0.12)'}
						onPress={onSync}
						style={styles.item}
					>
						<View>
							<Text
								style={{
									...styles.title,
									color: colors.value.RED,
								}}
							>
								{'Sincronizar base de dados'}
							</Text>
							<Text style={styles.detail}>
								{`Última sincronização: ${
									sync.data?.date && sync.data?.time
										? `${sync.data.date} - ${sync.data.time}.`
										: 'aplicativo não sincronizado.'
								}`}
							</Text>
						</View>
					</TouchableHighlight> */}
					<Separator />
					<TouchableHighlight
						underlayColor={'rgba(0, 0, 0, 0.12)'}
						onPress={onLogout}
						style={styles.item}
					>
						<View>
							<Text
								style={{
									...styles.title,
									color: colors.value.RED,
								}}
							>
								{'Sair do aplicativo'}
							</Text>
							<Text style={styles.detail}>
								{`Desconecte seu usuário do aplicativo.`}
							</Text>
						</View>
					</TouchableHighlight>
				</ScrollView>
			</Container>
		</>
	)
}
