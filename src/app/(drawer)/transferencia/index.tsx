/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
	Container,
	Checkbox,
	EmptyList,
	FloatingButton,
	Searchbar,
	Input,
	Separator,
	alert,
	confirm,
	InputRef,
	error,
	Search,
	useColors,
	useTheme,
} from '@hproinformatica/hpro-components'
import { isNullOrUndefined } from '@hproinformatica/hpro-functions'
import { DrawerActions } from '@react-navigation/native'
import { useNavigation, useRouter, useGlobalSearchParams } from 'expo-router'
import React, { useEffect, useRef, useState } from 'react'
import { Alert, FlatList, Pressable, RefreshControl, Text, View, Keyboard } from 'react-native'
import { post } from '@hproinformatica/hpro-functions'

/* Project */
import Button from '@/components/Button'
import { useLoading } from '@/contexts/loading'
import { useUser } from '@/contexts/user'
import D from '@/database/tables'
import { styles } from './styles'
import { ScrollView } from 'react-native-gesture-handler'
import { bool, integer } from 'src/@types'

export default () => {
	/* Router */
	const params = useGlobalSearchParams()

	/* Contexts */
	const colors = useColors()
	const loading = useLoading()
	const navigation = useNavigation()
	const router = useRouter()
	const theme = useTheme()
	const user = useUser()
	const [coletor, setColector] = useState<boolean>()

	/* States */
	const [data, setData] = React.useState<HPro.Transfer>({
		bar: '',
		mat: 0,
		matdes: '',
		lot: '',
		rol: '',
		locori: '',
		sal: 0,
		qtd: 0,
		locdes: '',
	})

	setColector(false)

	const refSearch = useRef<InputRef>(null)

	var salvo = false;

	useEffect(() => {
		refSearch.current?.focus()
		setData(() => ({
			bar: '',
			mat: 0,
			matdes: '',
			lot: '',
			rol: '',
			locori: '',
			sal: 0,
			qtd: 0,
			locdes: '',
		}))
	}, [])

	useEffect(() => {
		if (data.bar.length == 16 && data.qtd > 0) {
			SalvarClick()
			refSearch.current?.focus()
		}
	}, [data])

	async function LerCodBarras(cod: string) {
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<HPro.Transfer>("$transferencia_codbarras", {
				tok: _user.tok,
				emp: _user.emp,
				bar: cod,
			})

			if (!response.success) {
				setData((prev) => ({
					...prev,
					bar: ''
				}))
				refSearch.current?.focus()
				return alert({
					title: 'Atenção!',
					message: response.message,
				})
			}

			if (isNullOrUndefined(response.content)) {
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível ler o código de barras.',
				})
			}

			setData(response.content)

			setColector(true)

			setData((prev) => ({
				...prev,
				_qtd: String(response.content!.sal),
				qtd: response.content!.sal,
			}))


			refSearch.current?.focus()

		} catch (err) {
			error({
				title: 'Erro ao carregar os itens.',
				error: err,
			})
		} finally {
			return
		}
	}

	async function SalvarClick() {
		if (!data.mat) {
			return alert({
				title: 'O código de barras deve ser informado.'
			})
		}

		if (data.qtd == 0) {
			return alert({
				title: 'A quantidade deve ser informada.'
			})
		}

		if (data.qtd < 0) {
			return alert({
				title: 'A quantidade não pode ser negativa.'
			})
		}

		if (data.rol == '') {
			return alert({
				title: 'O rolo deve ser informado.'
			})
		}

		loading.setValue(true)
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post("$transferencia_gravar", {
				lot: data.lot,
				rol: data.rol,
				mat: data.mat,
				locori: data.locori,
				locdes: data.locdes,
				emp: _user.emp,
				qtd: data.qtd,
			})

			if (!response.success)
				return alert({
					title: 'Atenção!',
					message: response.message,
				})

			if (isNullOrUndefined(response.content)) {
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível salvar.',
				})
			} else {
				salvo = true
			}

			setData(() => ({
				bar: '',
				mat: 0,
				matdes: '',
				lot: '',
				rol: '',
				locori: '',
				sal: 0,
				qtd: 0,
				locdes: '',
			}))

			setColector(false)

			refSearch.current?.focus()

		} catch (err) {
			error({
				title: 'Erro ao efetuar a transferência.',
				error: err,
			})
		} finally {
			loading.setValue(false)
			if (salvo) {
				router.replace('/')
				return
			}
		}
	}

	return (
		<>
			<Container
				title={'Transferência entre locais'}
				icon={
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'chevron-left'}
						size={30}
						onPress={async () => {
							{
								if ((await confirm({
									title: 'Deseja voltar?',
									message:
										'As alterações não serão salvas.',
									negativeText: 'Não',
									positiveText: 'Sim',
								}))) {
									setData(() => ({
										bar: '',
										mat: 0,
										matdes: '',
										lot: '',
										rol: '',
										locori: '',
										sal: 0,
										qtd: 0,
										locdes: '',
									}))
									router.replace('/(drawer)/home')
								}
							}
						}}
					/>
				}
				actions={[
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'content-save'}
						size={30}
						onPress={() => {
							LerCodBarras(data.bar)
							SalvarClick
						}}
					/>,
				]}
			>
				<ScrollView>
					<View style={{
						padding: 15,
						gap: 15
					}}>
						<Input
							placeholder={'Código de barras'}
							value={data.bar}
							ref={refSearch}
							onChangeText={(text) => {
								setData((prev) => ({
									...prev,
									bar: text || '',
								}))
								if (text.length == 16) {
									LerCodBarras(text)
								}
							}}
							onBlur={() => {
								if (!isNullOrUndefined(data.bar) && (data.bar != '')) {
									LerCodBarras(data.bar)
								}
							}}
						/>
						<Input
							disabled={true}
							placeholder={'Material'}
							value={data.matdes}
						/>
						<Text style={{ fontWeight: 'bold', fontSize: 15 }} allowFontScaling={false}>Informações</Text>
						<Input
							keyboardType={'decimal-pad'}
							placeholder={'Quantidade'}
							value={String(data.qtd)}
							onChangeText={(value) => {
								setData((prev) => ({
									...prev,
									_qtd: value,
									qtd: parseFloat(
										value
											.replace(',', '.')
											.replace(/[^0-9.]/g, '')
											.replace(/(\..*)\./g, '$1')
									),
								}))
							}}
							onBlur={() =>
								setData((prev) => ({
									...prev,
									_qtd: new Intl.NumberFormat('pt-BR', {
										style: 'decimal',
										minimumFractionDigits: 4,
									}).format(Number(data.qtd))
								}))
							}
						/>
						<Input
							disabled={true}
							placeholder={'Lote'}
							value={data.lot}
						/>
						<Input
							disabled={true}
							placeholder={'Rolo'}
							value={String(data.rol)}
						/>
						<Input
							disabled={true}
							placeholder={'Saldo'}
							value={(data.sal == 0) ? '' : String(data.sal)}
						/>
						<View style={{ height: 100 }}></View>
					</View>
				</ScrollView>
			</Container>
		</>
	)
}
