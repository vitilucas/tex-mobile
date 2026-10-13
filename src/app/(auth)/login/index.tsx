/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import type { InputRef } from '@hproinformatica/hpro-components'
import {
	Container,
	Input,
	alert,
	error,
	useTheme,
} from '@hproinformatica/hpro-components'
import { isNullOrUndefined, post } from '@hproinformatica/hpro-functions'
import Constants from 'expo-constants'
import { useRouter } from 'expo-router'
import React from 'react'
import { Image, ScrollView, Text, View } from 'react-native'

/* Project */
import Button from '@/components/Button'
import { useLoading } from '@/contexts/loading'
import { useNotification } from '@/contexts/notification'
import { useUser } from '@/contexts/user'
import { structure } from '@/database/structure'
import { styles } from '../../../@types/login/styles'
import type { Data } from '../../../@types/login/types'

export default function AuthLogin() {
	/* Contexts */
	const loading = useLoading()
	const notification = useNotification()
	const router = useRouter()
	const theme = useTheme()
	const user = useUser()

	/* States */
	const [data, setData] = React.useState<Data>({
		usr: '',
		pwd: '',
	})

	/* References */
	const refUsername = React.useRef<InputRef>(null)
	const refPassword = React.useRef<InputRef>(null)

	/* Effects */
	React.useEffect(() => {
		onProcess()
	}, [])

	function onProcess() {
		if (__DEV__)
			setData({
				usr: 'A',
				pwd: 'A',
			})
	}

	/* Functions */
	async function onSignIn() {
		if (!data.usr)
			return alert({
				title: 'Campo obrigatório!',
				message: 'O nome de usuário deve ser informado.',
			})
		else if (!data.pwd)
			return alert({
				title: 'Campo obrigatório!',
				message: 'A senha deve ser informada.',
			})

		// loading.setValue(true)
		try {
			const response = await post<HPro.User>('$auth_login', {
				app: Constants.expoConfig?.slug ?? '',
				ide: 'ip',//notification.get('expo'),
				usr: data.usr,
				pwd: data.pwd,
			})

			if (!response.success)
				return alert({
					title: 'Atenção!',
					message: response.message,
				})

			if (isNullOrUndefined(response.content))
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível efetuar o login.',
				})

			await user.save(response.content)
			await structure()
			router.replace('../(drawer)/(separacao)')
			//router.replace('/')
		} catch (err) {
			error({
				title: 'Erro ao efetuar login!',
				error: err,
			})
		} finally {
			// loading.setValue(false)
		}
	}

	function onServer() {
		router.push('/(settings)/server')
	}

	return (
		<>
			<Container>
				<ScrollView>
					<View style={styles.container}>
						<View style={styles.logoContainer}>
							<Image
								source={require('@/assets/images/logo.png')}
								style={styles.logo}
							/>
						</View>

						<View style={styles.inputContainer}>
							<Input
								placeholder={'Usuário'}
								ref={refUsername}
								value={data.usr}
								onChangeText={(value) =>
									setData((prev) => ({
										...prev,
										usr: value,
									}))
								}
							/>
							<Input
								placeholder={'Senha'}
								ref={refPassword}
								type={'password'}
								value={data.pwd}
								onChangeText={(value) =>
									setData((prev) => ({
										...prev,
										pwd: value,
									}))
								}
							/>
							<Button onPress={onSignIn}>
								<Text
									style={{
										color: theme.value.primaryText,
									}}
									allowFontScaling={false}
								>
									{'Entrar'}
								</Text>
								<MaterialCommunityIcons
									name={'login'}
									color={theme.value.primaryText}
									size={20}
								/>
							</Button>
						</View>

						<View
							style={{
								marginTop: '60%',
							}}
						>
							<Button onPress={onServer}>
								<Text
									style={{
										color: theme.value.primaryText,
									}}
								>
									{'CONFIGURAÇÕES'}
								</Text>
								<MaterialCommunityIcons
									name={'server'}
									color={theme.value.primaryText}
									size={20}
								/>
							</Button>
						</View>
					</View>
				</ScrollView>
			</Container>
		</>
	)
}
