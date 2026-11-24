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
import HPro, { bool, integer } from 'src/@types'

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

	/* States */
	const [data, setData] = React.useState<HPro.Transfer>({
		bar: '',
		mat: 0,
		matdes: '',
		uni: '',
		lot: '',
		lotdis: 0,
		rol: '',
		roldis: 0,
		locori: 0,
		orides: '',
		sal: 0,
		qtd: 0,
		locdes: 0,
		desdes: '',
	})

	const refSearch = useRef<InputRef>(null)
	const [coletor, setColetor] = useState<boolean>(false)
	const [salvo, setSalvo] = useState<boolean>(false)
	const [materiais, setMateriais] = useState<HPro.Material[]>([])
	const [locais, setLocais] = useState<HPro.Local[]>([])
	const [lotes, setLotes] = useState<HPro.Lote[]>([])
	const [rolos, setRolos] = useState<HPro.Rolo[]>([])
	const [quantidade, setQuantidade] = useState<String>('0,0')

	useEffect(() => {
		resetData()
		CarregaMateriais()
		CarregaLocais()
	}, [user.data])

	useEffect(() => {
		console.log(`Lotes do ${data.matdes}`)
		CarregaLotes(data.mat)
	}, [data.mat])

	useEffect(() => {
		console.log(`Rolos do ${data.matdes} e ${data.lot}`)
		CarregaRolos(data.mat, data.lot)
	}, [data.mat, data.lot])

	function resetData() {
		setData(() => ({
			bar: '',
			mat: 0,
			matdes: '',
			uni: '',
			lot: '',
			lotdis: 0,
			rol: '',
			roldis: 0,
			locori: 0,
			orides: '',
			sal: 0,
			qtd: 0,
			locdes: 0,
			desdes: '',
		}))
		setQuantidade('0,0')
	}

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

			setData(prev => ({
				...prev,
				...response.content
			}))

			setQuantidade(String(response.content!.sal).replace('.', ','))

			setData((prev) => ({
				...prev,
				qtd: response.content!.sal,
			}))

			setColetor(true)

		} catch (err) {
			error({
				title: 'Erro ao carregar a etiqueta.',
				error: err,
			})
		} finally {
			return
		}
	}

	async function CarregaMateriais()  {
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{materiais: HPro.Material[]}>("$transferencia_materiais", {
				tok: _user.tok,
				emp: _user.emp,
			})

			if (!response.success)
				return alert({
					title: 'Atenção!',
					message: response.message,
				})

			if (isNullOrUndefined(response.content)) {
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível carregar os materiais.',
				})
			}

			setMateriais(response.content.materiais)

		} catch (err) {
			error({
				title: 'Erro ao carregar os materiais.',
				error: err,
			})
		} finally {
			return
		}
	}

	async function CarregaLotes(mat: HPro.integer)  {
		try {
			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				lotes: HPro.Lote[]
			}>("$transferencia_lotes", {
				tok: _user.tok,
				emp: _user.emp,
				mat: mat
			})

			if (!response.success)
				return alert({
					title: 'Atenção!',
					message: response.message,
				})

			if (isNullOrUndefined(response.content)) {
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível carregar os lotes.',
				})
			}

			setLotes(response.content.lotes)

		} catch (err) {
			error({
				title: 'Erro ao carregar os lotes.',
				error: err,
			})
		} finally {
			return
		}
	}

		async function CarregaRolos(mat: HPro.integer, lot: HPro.string)  {
			try {
				const _user = await user.data
				if (!_user) {
					return
				}

				const response = await post<{
					rolos: HPro.Rolo[]
				}>("$transferencia_rolos", {
					tok: _user.tok,
					emp: _user.emp,
					mat: mat,
					lot: lot
				})

				if (!response.success)
					return alert({
						title: 'Atenção!',
						message: response.message,
					})

				if (isNullOrUndefined(response.content)) {
					return alert({
						title: 'Atenção!',
						message: 'Não foi possível carregar os rolos.',
					})
				}

				setRolos(response.content.rolos)

			} catch (err) {
				error({
					title: 'Erro ao carregar os rolos.',
					error: err,
				})
			} finally {
				return
			}
		}

		async function CarregaLocais() {
			try {
				const _user = await user.data
				if (!_user) {
					return
				}

				const response = await post<{
					locais: HPro.Local[]
				}>("$transferencia_locais", {
					tok: _user.tok,
					emp: _user.emp,
				})

				if(!response.success)
					return alert({
						title: "Atenção!",
						message: response.message,
					})

				if (isNullOrUndefined(response.content)) {
					return alert({
						title: 'Atenção!',
						message: 'Não foi possível carregar os locais.',
					})
				}

				setLocais(response.content.locais)

			} catch (err) {
				error({
					title: 'Erro ao carregar os locais.',
					error: err,
				})
			} finally {
				return
			}
		}

		async function SalvarClick() {
			if (!data.mat) {
				return alert({
				title: 'O material deve ser informado.'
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

		if (!data.rol) {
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
				tok: _user.tok,
				usr: _user.usr,
				lot: data.lot,
				rol: data.rol,
				mat: data.mat,
				locori: String(data.locori),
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
			}

			resetData()

			setColetor(false)

			setSalvo(true)

		} catch (err) {
			error({
				title: 'Erro ao efetuar a transferência.',
				error: err,
			})
		} finally {
			loading.setValue(false)
			if (salvo) {
				// router.replace('/')
				return alert({
					title: 'Atenção!',
					message: 'Transferência Realizada com Sucesso',
				})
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
									resetData()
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
						onPress={SalvarClick}
					/>,
				]}
			>
				<ScrollView>
					<View style={{
						padding: 15,
						gap: 15
					}}>
						<Input
							placeholder={'Etiqueta'}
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
								if (text.length < 16) {
									setData(() => ({
										bar: text,
										mat: 0,
										matdes: '',
										uni: '',
										lot: '',
										lotdis: 0,
										rol: '',
										roldis: 0,
										locori: 0,
										orides: '',
										sal: 0,
										qtd: 0,
										locdes: 0,
										desdes: '',
									}))
								}
							}}
							onBlur={() => {
								if (!isNullOrUndefined(data.bar) && (data.bar != '')) {
									LerCodBarras(data.bar)
								}
							}}
						/>

						<Search
							disabled={coletor}
							placeholder={'Material'}
							value={data.mat ? `${data.mat} - ${data.matdes}` : ''}
							onClear={() => {
								setData((prev) => ({
									...prev,
									mat: 0,
									matdes: '',
									uni: '',
									lot: '',
									rol: '',
									qtd: 0.0000,
									sal: 0.0000,
								}))
							}}
							onRequest={() => {
								return materiais
							}}
							onSelect={async (item) => {
									setData((prev) => ({
										...prev,
										mat: item.mat,
										matdes: item.matdes,
										uni: item.uni,
									}))
							}}
							EmptyList={(props) => (
								<EmptyList
									{...props}
									title={'Nenhum material encontrado'}
									message={
										'Não foi possível encontrar nenhum material com os parâmetros informados.'
									}
							/>
							)}
							IconContainer={({ onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primaryText}
									name={'chevron-left'}
									size={30}
									onPress={onPress}
								/>
							)}
							IconInput={({ stage, onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primary}
									name={stage === 'clear' ? 'close' : 'magnify'}
									size={30}
									onPress={onPress}
								/>
							)}
							Item={({ item }) => (
								<View
									style={{
										paddingHorizontal: 10,
										paddingVertical: 20,
									}}
								>
									<Text
										style={{
											fontSize: 16,
											fontWeight: 'bold',
										}}
										allowFontScaling={false}
									>
										{`${item.mat} - ${item.matdes}`}
									</Text>
								</View>
							)}
							Searchbar={(props) => (
								<View style={styles.searchbar}>
									<Searchbar
										{...props}
										Icon={({ stage, onPress }) => (
											<MaterialCommunityIcons
												color={theme.value.primary}
												name={stage === 'clear' ? 'close' : 'magnify'}
												size={30}
												onPress={onPress}
											/>
										)}
									/>
								</View>
							)}
						/>

						<Search
							disabled={coletor}
							placeholder={'Lote origem'}
							value={data.lot ? data.lot : ''}
							onClear={() => {
								setData((prev) => ({
									...prev,
									lot: '',
									rol: '',
									qtd: 0.0000,
									sal: 0.0000,
								}))
							}}
							onRequest={() => {
								return lotes
							}}
							onSelect={async (item) => {
									setData((prev) => ({
										...prev,
										lot: item.num,
										lotdis: item.dis
									}))
							}}
							EmptyList={(props) => (
								<EmptyList
									{...props}
									title={'Nenhum lote encontrado'}
									message={
										'Não foi possível encontrar nenhum lote com os parâmetros informados.'
									}
							/>
							)}
							IconContainer={({ onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primaryText}
									name={'chevron-left'}
									size={30}
									onPress={onPress}
								/>
							)}
							IconInput={({ stage, onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primary}
									name={stage === 'clear' ? 'close' : 'magnify'}
									size={30}
									onPress={onPress}
								/>
							)}
							Item={({ item }) => (
								<View
									style={{
										paddingHorizontal: 10,
										paddingVertical: 20,
									}}
								>
									<Text
										style={{
											fontSize: 16,
											fontWeight: 'bold',
										}}
										allowFontScaling={false}
									>
										{`${item.num} - ${item.dis}`}
									</Text>
								</View>
							)}
							Searchbar={(props) => (
								<View style={styles.searchbar}>
									<Searchbar
										{...props}
										Icon={({ stage, onPress }) => (
											<MaterialCommunityIcons
												color={theme.value.primary}
												name={stage === 'clear' ? 'close' : 'magnify'}
												size={30}
												onPress={onPress}
											/>
										)}
									/>
								</View>
							)}
						/>

						<Search
							disabled={coletor}
							placeholder={'Rolo'}
							value={data.rol ? String(data.rol) : ''}
							onClear={() => {
								setData((prev) => ({
									...prev,
									rol: '',
									qtd: 0.0000,
									sal: 0.0000,
								}))
							}}
							onRequest={() => {
								return rolos
							}}
							onSelect={async (item) => {
									setData((prev) => ({
										...prev,
										rol: item.num,
										sal: item.dis,
									}))
							}}
							EmptyList={(props) => (
								<EmptyList
									{...props}
									title={'Nenhum rolo encontrado'}
									message={
										'Não foi possível encontrar nenhum rolo com os parâmetros informados.'
									}
							/>
							)}
							IconContainer={({ onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primaryText}
									name={'chevron-left'}
									size={30}
									onPress={onPress}
								/>
							)}
							IconInput={({ stage, onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primary}
									name={stage === 'clear' ? 'close' : 'magnify'}
									size={30}
									onPress={onPress}
								/>
							)}
							Item={({ item }) => (
								<View
									style={{
										paddingHorizontal: 10,
										paddingVertical: 20,
									}}
								>
									<Text
										style={{
											fontSize: 16,
											fontWeight: 'bold',
										}}
										allowFontScaling={false}
									>
										{`${item.num} - ${item.dis}`}
									</Text>
								</View>
							)}
							Searchbar={(props) => (
								<View style={styles.searchbar}>
									<Searchbar
										{...props}
										Icon={({ stage, onPress }) => (
											<MaterialCommunityIcons
												color={theme.value.primary}
												name={stage === 'clear' ? 'close' : 'magnify'}
												size={30}
												onPress={onPress}
											/>
										)}
									/>
								</View>
							)}
						/>

						<Input
							disabled={true}
							placeholder={'Saldo'}
							value={(data.sal == 0) ? '' : String(data.sal.toFixed(4))}
							onChangeText={(value) => {
								setData((prev) => ({
									...prev,
									sal: parseFloat(
										value
											.replace(',', '.')
											.replace(/[^0-9.]/g, '')
											.replace(/(\..*)\./g, '$1')
									),
								}))
							}}
						/>

						<Input
							keyboardType={'decimal-pad'}
							placeholder={'Qtd a transferir'}
							value={String(quantidade)}
							onChangeText={(value) => {
								const texto = value
									.replace('.', ',')
									.replace(/[^0-9,]/g, '')
									.replace(/(,.*),/g, '$1')
								const num = parseFloat(texto.replace(',', '.'))

								setQuantidade(texto)
								setData((prev) => ({ ...prev, qtd: isNaN(num) ? 0 : num }))
							}}
							onBlur={() => {
								setQuantidade(data.qtd ? data.qtd.toFixed(4).replace('.', ',') : '0,0')
							}}
						/>

						<Search
							placeholder={'Local origem'}
							value={ data.locori ?
								`${data.locori} - ${ data.orides ||
								locais.find((local) => Number(local.cod) === Number(data.locori))?.des ||
								'' }`
								: '' }
							onClear={() => {
								setData((prev) => ({
									...prev,
									locori: 0,
									orides: ''
								}))
							}}
							onRequest={() => {
								return locais
							}}
							onSelect={async (item) => {
									setData((prev) => ({
										...prev,
										locori: item.cod,
										orides: item.des
									}))
							}}
							EmptyList={(props) => (
								<EmptyList
									{...props}
									title={'Nenhum local encontrado'}
									message={
										'Não foi possível encontrar nenhum local com os parâmetros informados.'
									}
							/>
							)}
							IconContainer={({ onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primaryText}
									name={'chevron-left'}
									size={30}
									onPress={onPress}
								/>
							)}
							IconInput={({ stage, onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primary}
									name={stage === 'clear' ? 'close' : 'magnify'}
									size={30}
									onPress={onPress}
								/>
							)}
							Item={({ item }) => (
								<View
									style={{
										paddingHorizontal: 10,
										paddingVertical: 20,
									}}
								>
									<Text
										style={{
											fontSize: 16,
											fontWeight: 'bold',
										}}
										allowFontScaling={false}
									>
										{`${item.cod} - ${item.des}`}
									</Text>
								</View>
							)}
							Searchbar={(props) => (
								<View style={styles.searchbar}>
									<Searchbar
										{...props}
										Icon={({ stage, onPress }) => (
											<MaterialCommunityIcons
												color={theme.value.primary}
												name={stage === 'clear' ? 'close' : 'magnify'}
												size={30}
												onPress={onPress}
											/>
										)}
									/>
								</View>
							)}
						/>

						<Search
							placeholder={'Local destino'}
							value={data.locdes ? `${data.locdes} - ${data.desdes}` : '' }
							onClear={() => {
								setData((prev) => ({
									...prev,
									locdes: 0,
									desdes: ''
								}))
							}}
							onRequest={() => {
								return locais
							}}
							onSelect={async (item) => {
									setData((prev) => ({
										...prev,
										locdes: item.cod,
										desdes: item.des
									}))
							}}
							EmptyList={(props) => (
								<EmptyList
									{...props}
									title={'Nenhum local encontrado'}
									message={
										'Não foi possível encontrar nenhum local com os parâmetros informados.'
									}
							/>
							)}
							IconContainer={({ onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primaryText}
									name={'chevron-left'}
									size={30}
									onPress={onPress}
								/>
							)}
							IconInput={({ stage, onPress }) => (
								<MaterialCommunityIcons
									color={theme.value.primary}
									name={stage === 'clear' ? 'close' : 'magnify'}
									size={30}
									onPress={onPress}
								/>
							)}
							Item={({ item }) => (
								<View
									style={{
										paddingHorizontal: 10,
										paddingVertical: 20,
									}}
								>
									<Text
										style={{
											fontSize: 16,
											fontWeight: 'bold',
										}}
										allowFontScaling={false}
									>
										{`${item.cod} - ${item.des}`}
									</Text>
								</View>
							)}
							Searchbar={(props) => (
								<View style={styles.searchbar}>
									<Searchbar
										{...props}
										Icon={({ stage, onPress }) => (
											<MaterialCommunityIcons
												color={theme.value.primary}
												name={stage === 'clear' ? 'close' : 'magnify'}
												size={30}
												onPress={onPress}
											/>
										)}
									/>
								</View>
							)}
						/>

						<View style={{ height: 100 }}></View>
					</View>
				</ScrollView>
			</Container>
		</>
	)
}
