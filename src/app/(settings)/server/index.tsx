/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import type { InputRef } from '@hproinformatica/hpro-components'
import {
	Container,
	Input,
	alert,
	useTheme,
} from '@hproinformatica/hpro-components'
import { useRouter } from 'expo-router'
import React from 'react'
import { ScrollView, View } from 'react-native'

/* Project */
import { useLoading } from '@/contexts/loading'
import { useServer } from '@/contexts/server'
import { styles } from './styles'
import type { Data } from './types'

export default function SettingsServer() {
	/* Contexts */
	const loading = useLoading()
	const router = useRouter()
	const server = useServer()
	const theme = useTheme()

	/* References */
	const refAddress = React.useRef<InputRef>(null)

	/* States */
	const [data, setData] = React.useState<Data>({
		address: '',
		port: '',
	})

	/* Effects */
	React.useEffect(() => {
		onProcess()
	}, [])

	async function onProcess() {
		const _server = await server.load()
		setData({
			address: _server?.address ?? '',
			port: _server?.port ?? '',
		})
	}

	async function onSave() {
		if (!data.address) {
			alert({
				title: 'Campo obrigatório!',
				message: 'O endereço do servidor deve ser informado.',
			})
			refAddress.current?.focus()
			return
		}

		loading.setValue(true)
		try {
			await server.save({
				address: data.address,
				port: data.port,
			})

			alert({
				title: 'Sucesso!',
				message: 'As configurações do servidor foram salvas com sucesso.',
			})

			router.back()
		} finally {
			loading.setValue(false)
		}
	}

	return (
		<>
			<Container
				icon={
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'chevron-left'}
						size={30}
						onPress={() => router.back()}
					/>
				}
				title={'Servidor'}
				actions={[
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'content-save'}
						size={30}
						onPress={onSave}
					/>,
				]}
			>
				<ScrollView automaticallyAdjustKeyboardInsets>
					<View style={styles.container}>
						<Input
							onChangeText={(value) => {
								setData((prev) => ({
									...prev,
									address: value,
								}))
							}}
							placeholder={'Endereço do Servidor'}
							ref={refAddress}
							value={data.address}
						/>
						<Input
							keyboardType={'numbers-and-punctuation'}
							onChangeText={(value) => {
								setData((prev) => ({
									...prev,
									port: value,
								}))
							}}
							placeholder={'Porta'}
							value={data.port}
						/>
					</View>
				</ScrollView>
			</Container>
		</>
	)
}
