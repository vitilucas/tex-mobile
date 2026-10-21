/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
	Container,
	EmptyList,
	FloatingButton,
	Searchbar,
	Separator,
	alert,
	confirm,
	error,
	Search,
	useColors,
	useTheme,
} from '@hproinformatica/hpro-components'
import { isNullOrUndefined } from '@hproinformatica/hpro-functions'
import { useFocusEffect, useNavigation, useRouter } from 'expo-router'
import React, { useCallback, useEffect } from 'react'
import { Alert, FlatList, Pressable, RefreshControl, Text, View } from 'react-native'
import { post } from '@hproinformatica/hpro-functions'

/* Project */
import Button from '@/components/Button'
import { useLoading } from '@/contexts/loading'
import { useUser } from '@/contexts/user'
import { styles } from './styles'
import ModalIncluir from './modal_incluir'


export default () => {
	/* Contexts */
	const colors = useColors()
	const loading = useLoading()
	const navigation = useNavigation()
	const router = useRouter()
	const theme = useTheme()
	const user = useUser()

	/* States */

	const [modalVisible, setModalVisible] = React.useState(false)
	const [numPev, setNumPev] = React.useState<string>('')
	const [dat, setDat] = React.useState<string>('')
	const [cli, setCli] = React.useState<string>('')
	const [sales, setSales] = React.useState<HPro.Sale[]>([])
	const [itens, setItens] = React.useState<HPro.Itens[]>([])
	const [selected, setSelected] = React.useState<HPro.Itens | null>()

	const isFirstRender = React.useRef(true)

	useFocusEffect(
		useCallback(() => {
			if (isFirstRender.current) {
				setNumPev('')
				isFirstRender.current = false
			}

			CarregaPedidos()

			if (numPev) {
				CarregaItens(numPev)
			}

			setSelected(null)
		}, [numPev])
	)

	async function CarregaPedidos() {
		loading.setValue(true)
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				sales: HPro.Sale[]
			}>("$separacao_list", {
				tok: _user.tok,
				emp: _user.emp
			})

			if (!response.success)
				return alert({
					title: 'Atenção!',
					message: response.message,
				})

			if (isNullOrUndefined(response.content)) {
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível carregar os pedidos.',
				})
			}

			setSales(response.content.sales)

		} catch (err) {
			error({
				title: 'Erro ao carregar pedidos.',
				error: err,
			})
		} finally {
			loading.setValue(false)
		}
	}

	async function CarregaItens(pev: String) {
		try {

			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				itens: HPro.Itens[]
			}>("$separacao_itens", {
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
					message: 'Não foi possível carregar os itens.',
				})
			}

			setItens(response.content.itens)
			setSelected(null)

		} catch (err) {
			error({
				title: 'Erro ao carregar itens.',
				error: err,
			})
		} finally {
			return
		}
	}

	async function Estornar() {
		if (selected!.qtdsep == 0) {
			return alert({
				title: 'Item sem quantidade separada.',
				message: 'Só é possível estornar itens que já foram separados.'
			})
		}

		if (await confirm({
			title: 'Confirma o estorno?\nTodas as separações deste item serão excluídas.',
			positiveText: 'Sim',
			negativeText: 'Não'
		})) {

			loading.setValue(true)
			try {

				const _user = await user.data
				if (!_user) {
					return
				}

				const response = await post("$separacao_estornar", {
					tok: _user.tok,
					emp: _user.emp,
					pev: numPev,
					seq: selected!.seq
				})

				if (!response.success)
					return alert({
						title: 'Atenção!',
						message: response.message,
					})

				if (isNullOrUndefined(response.content)) {
					return alert({
						title: 'Atenção!',
						message: 'Não foi possível estornar.',
					})
				}

			} catch (err) {
				error({
					title: 'Erro ao efetuar o estorno.',
					error: err,
				})
			} finally {
				loading.setValue(false)
				CarregaItens(numPev)
				return alert({
					title: 'Estorno efetuado com sucesso.'
				})
			}
		}
	}

	function ManualClick() {
		router.push(`./(manual)/${numPev}?&pev=${numPev}&dat=${dat}&cli=${cli}`)
		setModalVisible(false)
	}

	function AutomaticaClick() {
		router.push(`./(automatica)/${numPev}?&pev=${numPev}&dat=${dat}&cli=${cli}`)
		setModalVisible(false)
	}

	function SeparacoesClick() {
		router.push(
			`./(separacoes)/${numPev+selected!.mat}?&pev=${numPev}&mat=${selected!.mat}&seq=${selected!.seq}`,
		)
	}

	async function FinalizarClick() {
		if ((await confirm({
			title: 'Confirma a finalização?',
			message:
				'Todos os itens com quantidade separada serão marcados como finalizados no aplicativo.',
			negativeText: 'Não',
			positiveText: 'Sim',
		}))) {
			loading.setValue(true)
			try {

				const _user = await user.data
				if (!_user) {
					return
				}

				const response = await post("$separacao_finalizar", {
					tok: _user.tok,
					emp: _user.emp,
					pev: numPev
				})

				if (!response.success)
					return alert({
						title: 'Atenção!',
						message: response.message,
					})

				if (isNullOrUndefined(response.content)) {
					return alert({
						title: 'Atenção!',
						message: 'Não foi possível finalizar.',
					})
				}

			} catch (err) {
				error({
					title: 'Erro ao efetuar a finalização.',
					error: err,
				})
			} finally {
				loading.setValue(false)
				CarregaItens(numPev)
				return alert({
					title: 'Finalização efetuada com sucesso.'
				})
			}
		} else {
			return
		}
	}

	console.log()
	
	return (
		<>
			<Container
				title={'Separação'}
				icon={[
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'cog'}
						size={30}
						onPress={() => {
							router.push('/(settings)/settings')
						}}
					/>,
				]}
				actions={[
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'reload'}
						size={30}
						onPress={() => {
							CarregaPedidos()
						}}
					/>
				]}
			>
				<View style={{ padding: 10, flex: 1, marginBottom: 5 }}>
					<Search
						placeholder={'Pedido'}
						value={numPev.replace(/^(\d{2})(\d{6})$/, '$1/$2')}
						onClear={() => {
							setNumPev('')
							setDat('')
							setCli('')
							setItens([])
						}}
						onRequest={() => {
							CarregaPedidos
							return sales
						}}
						onSelect={async (item) => {
							setNumPev(item.num)
							setDat(item.dat)
							setCli(String(item.cli) + ' - ' + item.clides)
							CarregaItens(item.num)
						}}
						EmptyList={(props) => (
							<EmptyList
								{...props}
								title={'Nenhum pedido de venda encontrado'}
								message={
									'Não foi possível encontrar nenhum pedido com os parâmetros informados.'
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
									{`${item.num.replace(/^(\d{2})(\d{6})$/, '$1/$2')} - ${item.clides}`}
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
					<FlatList
						data={itens}
						style={{ margin: -5, marginTop: 5}}
						renderItem={({ item }) => (
							<>
								<Pressable
									onPress={() => {
										if (selected != item) {
											setSelected(item)
										} else {
											setSelected(null)
										}
									}}
									style={(selected == item) ? {...styles.item, borderRadius: 3, backgroundColor: '#cde2db'} : styles.item}
								>
									<Text
										style={{
											...styles.title,
											color: theme.value.foregroundText,
											marginBottom: -15,
											fontWeight: '600'
										}}
										allowFontScaling={false}
									>
										<Text>{`${item.seq} - ${item.matdes} (${item.mat}) \n`}</Text>
									</Text>

									<View style={{ flexDirection: 'row', marginTop: 15 }}>
										<Text style={{ 
												...styles.title, 
												color: theme.value.foregroundText,
												fontWeight: '600',
												width: '50%',
												textAlign: 'left' 
											}}
											allowFontScaling={false}
										>
												{`Quantidade: ${item.qtd.toFixed(2)}`}
										</Text>
										<Text style={{ 
												...styles.title, 
												color: theme.value.foregroundText,
												fontWeight: '600',
												width: '50%',
												textAlign: 'right'
											}}
											allowFontScaling={false}
										>
											{`Separado: ${item.qtdsep.toFixed(2)}`}
										</Text>
									</View>
									<View style={{ flexDirection: 'row', marginTop: 15 }}>
										<Text style={{ 
												...styles.title, 
												color: theme.value.foregroundText,
												fontWeight: '600',
												width: '100%',
												textAlign: 'right'
											}}
											allowFontScaling={false}
										>
											{`Saldo: ${item.matsal.toFixed(3)}`}
										</Text>
									</View>
								</Pressable>
							</>
						)}
						ItemSeparatorComponent={() => (
							<>
								<Separator />
							</>
						)}
						ListEmptyComponent={
							<EmptyList
								title={'Nenhum item encontrado'}
								message={
									'Selecione um pedido para exibir os itens.'
								}
							/>
						}
					/>
					
				</View>
				<View style={{
					bottom: 10,
					paddingBottom: 10,
					width: '100%',
					justifyContent: 'space-evenly',
					backgroundColor: '#fff',
					alignItems: 'center',
					flexDirection: 'row',
					paddingTop: 15
				}}>
					<View style={{
						width: '45%',
						gap: 10
					}}>
						<Button onPress={() => {
							if (!numPev) {
								return alert({
									title: 'Pedido não selecionado',
									message: 'Não é possível incluir uma separação sem um pedido selecionado.'
								})
							} else {
								setModalVisible(true)
							}
						}}>
							<Text
								style={{
									color: theme.value.primaryText,
									fontWeight: 'bold'
								}}
								allowFontScaling={false}
							>
								{'Incluir'}
							</Text>
						</Button>
						<Button onPress={() => {
							if (!numPev) {
								return alert({
									title: 'Pedido não selecionado',
									message: 'Não é possível estornar sem um pedido selecionado.'
								})
							} else if(isNullOrUndefined(selected)) {
								return alert({
									title: 'Nenhum item foi selecionado',
									message: 'Selecione um item para estornar.'
								})
							} else {
								Estornar()
							}
						}}>
							<Text
								style={{
									color: theme.value.primaryText,
									fontWeight: 'bold'
								}}
								allowFontScaling={false}
							>
								{'Estornar'}
							</Text>
						</Button>
					</View>
					<View style={{
						width: '45%',
						gap: 10
					}}>
						<Button onPress={() => {
							if (!numPev) {
								return alert({
									title: 'Nenhum pedido foi selecionado',
									message: 'Não é possível listar as separações sem um pedido selecionado.'
								})
							} else if (selected?.qtdsep == 0) {
								return alert({
									title: 'Não há separações',
									message: 'Não há nenhuma separação para este item.'
								})
							} else if(isNullOrUndefined(selected)) {
								return alert({
									title: 'Nenhum item foi selecionado',
									message: 'Não é possível listar as separações sem um item selecionado.'
								})
							} else {
								SeparacoesClick()
							}
						}}>
							<Text
								style={{
									color: theme.value.primaryText,
									fontWeight: 'bold'
								}}
								allowFontScaling={false}
							>
								{'Separações'}
							</Text>
						</Button>
						<Button onPress={() => {
							if (!numPev) {
								return alert({
									title: 'Pedido não selecionado',
									message: 'Não é possível finalizar sem um pedido selecionado.'
								})
							} else {
								FinalizarClick()
							}
						}}>
							<Text
								style={{
									color: theme.value.primaryText,
									fontWeight: 'bold'
								}}
								allowFontScaling={false}
							>
								{'Finalizar'}
							</Text>
						</Button>
					</View>
				</View>
				<ModalIncluir
					visivel={modalVisible}
					onManual={ManualClick}
					onAutomatica={AutomaticaClick}
					onCancel={() =>
						setModalVisible(false)
					}
				/>
			</Container>
		</>
	)
}
