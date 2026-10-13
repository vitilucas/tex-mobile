/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
	Container,
	EmptyList,
	Searchbar,
	Input,
	alert,
	confirm,
	error,
	Search,
	useColors,
	useTheme,
} from '@hproinformatica/hpro-components'
import { isNullOrUndefined } from '@hproinformatica/hpro-functions'
import { useNavigation, useRouter, useGlobalSearchParams, useFocusEffect } from 'expo-router'
import React, { useEffect, useCallback } from 'react'
import { Alert, FlatList, Pressable, RefreshControl, Text, View } from 'react-native'
import type { HPEV, HIVE } from '@/database/tables/types'
import { post } from '@hproinformatica/hpro-functions'

/* Project */
import Button from '@/components/Button'
import { useLoading } from '@/contexts/loading'
import { useUser } from '@/contexts/user'
import { execute, select } from '@/database/execute'
import D from '@/database/tables'
import { styles } from './styles'
import { ScrollView } from 'react-native-gesture-handler'
import HPro, { integer } from 'src/@types'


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
	const [data, setData] = React.useState<HPro.Sep>({
		mat: 0,
		matdes: '',
		ite: 0,
		lot: '',
		rol: '',
		qtd: 0,
		_qtd: '',
		vol: 0,
		obs: '',
	})
	const [materiais, setMateriais] = React.useState<HPro.Material[]>([])
	const [matdes, setMatDes] = React.useState<string>('')
	const [ite, setIte] = React.useState<string>('')
	const [lot, setLot] = React.useState<string>('')
	const [rol, setRol] = React.useState<string>('')
	const [sal, setSal] = React.useState<string>('')
	const [uni, setUni] = React.useState<string>('')
	const [itens, setItens] = React.useState<HPro.MatIte[]>([])
	const [lotes, setLotes] = React.useState<HPro.Lote[]>([])
	const [rolos, setRolos] = React.useState<HPro.Rolo[]>([])

	var pev = String(params.pev)
	var dat = String(params.dat)
	var cli = String(params.cli)

	var salvo = false;

	useEffect(() => {
		CarregaMateriais(pev)
		setData(() =>({
			mat: 0,
			matdes: '',
			ite: 0,
			lot: '',
			rol: '',
			qtd: 0,
			_qtd: '',
			vol: 0,
			obs: '',
		}))
	}, [])

	useFocusEffect(
		useCallback(() => {
			CarregaMateriais(pev)
		}, [params.pev, params.mat]),
	)

	useEffect(() => {
		CarregaItens(pev, data.mat)
		CarregaLotes()
		CarregaRolos()
	}, [data.mat])

	useEffect(() => {
		CarregaRolos()
	}, [data.lot])

	async function CarregaMateriais(pev: String)  {
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				materiais: HPro.Material[]
			}>("$separacao_materiais", {
				tok: _user.tok,
				emp: _user.emp,
				pev: pev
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

	async function CarregaItens(pev: String, mat: integer)  {
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				itens: HPro.MatIte[]
			}>("$separacao_sep_ite", {
				tok: _user.tok,
				emp: _user.emp,
				pev: pev,
				mat: data.mat
			})

			if (!response.success)
				return alert({
					title: 'Atenção!',
					message: response.message,
				})

			if (isNullOrUndefined(response.content)) {
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível carregar os itens.',
				})
			}

			setItens(response.content.itens)

		} catch (err) {
			error({
				title: 'Erro ao carregar os itens.',
				error: err,
			})
		} finally {
			return
		}
	}
	
	async function CarregaLotes()  {
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				lotes: HPro.Lote[]
			}>("$separacao_lotes", {
				tok: _user.tok,
				emp: _user.emp,
				mat: data.mat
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

	async function CarregaRolos()  {
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				rolos: HPro.Rolo[]
			}>("$separacao_rolos", {
				tok: _user.tok,
				emp: _user.emp,
				mat: data.mat,
				lot: data.lot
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

	async function SalvarClick() {
		if (data.ite == 0) {
			return alert({
				title: 'O item deve ser informado.'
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

		if (data.lot == '') {
			return alert({
				title: 'O lote deve ser informado.'
			})
		}

		if (data.rol == '') {
			return alert({
				title: 'O rolo deve ser informado.'
			})
		}

		if (isNullOrUndefined(data.obs)) {
			setData((prev) => ({
				...prev,
				obs: ''
			}))
		}

		loading.setValue(true)
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post("$separacao_salvar", {
				tok: _user.tok,
				emp: _user.emp,
				pev: pev,
				ite: data.ite,
				mat: data.mat,
				qtd: data.qtd,
				lot: data.lot,
				rol: data.rol,
				obs: data.obs.trim(),
				bar: '* INCLUSÃO MANUAL *'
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

			setData(() =>({
				mat: 0,
				matdes: '',
				ite: 0,
				lot: '',
				rol: '',
				qtd: 0,
				_qtd: '',
				vol: 0,
				obs: '',
			}))
			setMatDes('')
			setIte('')
			setUni('')
			setLot('')
			setRol('')
			setSal('')
		} catch (err) {
			error({
				title: 'Erro ao efetuar a separação.',
				error: err,
			})
		} finally {
			loading.setValue(false)
			if (salvo) {
				// router.replace('/(drawer)/(separacao)')
				return alert({
					title: 'Separação efetuada com sucesso.'
				})
			}
		}
	}

	return (
		<>
			<Container
				title={'Separação manual'}
				icon={
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'chevron-left'}
						size={30}
						onPress={async () => {
							{if ((await confirm({
								title: 'Deseja voltar?',
								message:
									'As alterações não serão salvas.',
								negativeText: 'Não',
								positiveText: 'Sim',
							}))) {
							setData(() =>({
								mat: 0,
								matdes: '',
								ite: 0,
								lot: '',
								rol: '',
								qtd: 0,
								_qtd: '',
								vol: 0,
								obs: '',
							}))
							router.replace('../(separacao)')
						}}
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
						<Search
							placeholder={'Material'}
							value={matdes}
							onClear={() => {
								setData((prev) => ({
									...prev,
									mat: 0,
									matdes: '',
									ite: 0,
									qtd: 0,
									_qtd: '0,0000'
								}))
								setMatDes('')
								setIte('')
								setLot('')
								setRol('')
								setSal('')
								setUni('')
							}}
							onRequest={() => {
								return materiais
							}}
							onSelect={async (item) => {
								if (item.rou == 'Sim') {
									setData((prev) => ({
										...prev,
										mat: item.mat,
										matdes: item.matdes,
										rol: '9999'
									}))
									setRol('9999')
								} else {
									setData((prev) => ({
										...prev,
										mat: item.mat,
										matdes: item.matdes,
									}))
								}
								setUni(item.uni)
								setMatDes(String(item.mat) + ' - ' + item.matdes)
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
							placeholder={'Item'}
							value={ite}
							onClear={() => {
								setData((prev) => ({
									...prev,
									ite: 0
								}))
								setIte('')
							}}
							onRequest={() => {
								if (matdes != '') {
									return itens
								} else {
									return alert({
										title: 'O material deve ser informado',
										message: 'É necessário selecionar o material antes do item.'
									})
								}
							}}
							onSelect={async (item) => {
								setData((prev) => ({
									...prev,
									ite: item.seq
								}))
								setIte(String(item.seq))
							}}
							EmptyList={(props) => (
								<EmptyList
									{...props}
									title={'Nenhum item encontrado'}
									message={
										'Não foi possível encontrar nenhum item com os parâmetros informados.'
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
										{`${item.seq} - Quantidade: ${item.qtd.toFixed(2)}`}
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
						<Text style={{ fontWeight: 'bold', fontSize: 15 }} allowFontScaling={false}>Informações</Text>
						<Input
							disabled={true}
							placeholder={'Pedido'}
							value={pev.replace(/^(\d{2})(\d{6})$/, '$1/$2')}
						/>
						<Input
							disabled={true}
							placeholder={'Data'}
							value={dat}
						/>
						<Input
							disabled={true}
							placeholder={'Cliente'}
							value={cli}
							style={{ textAlign: 'left', fontSize: 17 }}
						/>
						<Input
							keyboardType={'decimal-pad'}
							placeholder={'Quantidade'}
							value={data._qtd}
							onBlur={ () => {
								if (data._qtd == '') {
								  setData((prev) => ({
										...prev,
										_qtd: '0,0000',
										qtd: 0
									}))	
								} else {
									setData((prev) => ({
										...prev,
										_qtd: new Intl.NumberFormat('pt-BR', {
											style: 'decimal',
											minimumFractionDigits: 4,
										}).format(Number(data.qtd))
									}))
								}}
							}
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
						/>
						<Input
							disabled={true}
							placeholder={'Unidade de medida'}
							value={uni}
						/>
						<Search
							placeholder={'Lote'}
							value={lot.replace(/^(\d{2})(\d{6})$/, '$1/$2')}
							onClear={() => {
								setData((prev) => ({
									...prev,
									lot: ''
								}))
								setLot('')
							}}
							onRequest={() => {
								if (matdes != '') {
									return lotes
								} else {
									return alert({
										title: 'O material deve ser informado',
										message: 'É necessário selecionar o material antes do lote.'
									})
								}
							}}
							onSelect={async (item) => {
								setData((prev) => ({
									...prev,
									lot: item.num
								}))
								setLot(item.num.replace(/^(\d{2})(\d{6})$/, '$1/$2'))
								if (rol == '9999') {
									setSal(String(item.dis))
								}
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
										{`${item.num} - Disponível: ${item.dis}`}
									</Text>
									<Text
										style={{
											fontSize: 16,
											fontWeight: 'bold',
											marginTop: 10
										}}
										allowFontScaling={false}
									>
										{`Lote fornecedor: ${item.lot}`}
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
							placeholder={'Rolo'}
							value={rol}
							onClear={() => {
								setData((prev) => ({
									...prev,
									rol: ''
								}))
								setRol('')
								setSal('')
							}}
							onRequest={() => {
								if (lot != '') {
									return rolos
								} else {
									return alert({
										title: 'O lote deve ser informado',
										message: 'É necessário selecionar o lote antes do rolo.'
									})
								}
							}}
							onSelect={async (item) => {
								setData((prev) => ({
									...prev,
									rol: item.num
								}))
								setRol(item.num)
								setSal(String(item.dis))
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
										{`${item.num} - Disponível: ${item.dis}`}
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
							value={sal}
						/>
						<Input
							disabled={false}
							multiline
							placeholder={'Observações'}
							value={data.obs}
							onChangeText={(text) =>
								setData((prev) => ({
									...prev,
									obs: text || '',
								}))
							}
							style={{
								minHeight: 200,
							}}
							numberOfLines={4}
						/>
					</View>
				</ScrollView>
			</Container>
		</>
	)
}
