/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
	Container,
	EmptyList,
	FloatingButton,
	Searchbar,
	Input,
	Separator,
	alert,
	confirm,
	error,
	Search,
	useColors,
	useTheme,
} from '@hproinformatica/hpro-components'
import { isNullOrUndefined } from '@hproinformatica/hpro-functions'
import { useFocusEffect, useNavigation, useRouter, useGlobalSearchParams } from 'expo-router'
import React, { useCallback, useEffect } from 'react'
import { Alert, FlatList, Pressable, RefreshControl, Text, View } from 'react-native'
import { post } from '@hproinformatica/hpro-functions'

/* Project */
import Button from '@/components/Button'
import { useLoading } from '@/contexts/loading'
import { useUser } from '@/contexts/user'
import { styles } from './styles'
import { ScrollView } from 'react-native-gesture-handler'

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
	const [separacoes, setSeparacoes] = React.useState<HPro.Sep[]>([])
	const [selected, setSelected] = React.useState<HPro.Sep | null>()

	useFocusEffect(
		useCallback(() => {
			onProcess()
		}, [params.pev, params.mat]),
	)

	async function onProcess() {
		loading.setValue(true)
		try {
			const _user = await user.data
			if (!_user) {
				return
			}

			const response = await post<{
				separacoes: HPro.Sep[]
			}>("$separacao_separacoes", {
				tok: _user.tok,
				emp: _user.emp,
				pev: String(params.pev),
				mat: String(params.mat)
			})

			if (!response.success)
				return alert({
					title: 'Atenção!',
					message: response.message,
				})

			if (isNullOrUndefined(response.content)) {
				return alert({
					title: 'Atenção!',
					message: 'Não foi possível carregar separações.',
				})
			}

			setSeparacoes(response.content.separacoes)
			
			setSelected(null)

		} catch (err) {
			error({
				title: 'Erro ao carregar separações.',
				error: err,
			})
		} finally {
			loading.setValue(false)
		}
	}

	async function ExcluirClick() {
		if (isNullOrUndefined(selected)) {
			return alert({
				title: 'Nenhum item selecionado',
				message: 'Selecione um item para realizar a exclusão.'
			})
		} else if ((
			await confirm({
				title: 'Excluir',
				message:
					'Deseja excluir este item da separação?',
				negativeText: 'Não',
				positiveText: 'Sim',
			})
		)) {
			loading.setValue(true)
			try {
	
				const _user = await user.data
				if (!_user) {
					return
				}

				const response = await post("$separacao_exclusao", {
					tok: _user.tok,
					emp: _user.emp,
					pev: String(params.pev),
					mat: String(params.mat),
					seq: String(params.seq),
					ite: selected.ite,
					lot: selected.lot,
					rol: selected.rol
				})
	
				if (!response.success)
					return alert({
						title: 'Atenção!',
						message: response.message,
					})
	
				if (isNullOrUndefined(response.content)) {
					return alert({
						title: 'Atenção!',
						message: 'Não foi possível excluir o item da separação.',
					})
				}
			} catch (err) {
				error({
					title: 'Erro ao excluir item da separação.',
					error: err,
				})
			} finally {
				loading.setValue(false)
				onProcess()
				return alert({
					title: 'Exclusão realizada com sucesso.'
				})
			}				
		}
	}

	return (
		<Container
			title={'Separações'}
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
		>
			<FlatList
				data={separacoes}
				refreshControl={
					<RefreshControl
						refreshing={loading.value}
						onRefresh={onProcess}
					/>
				}
				style={{ margin: 5 }}
				renderItem={({ item }) => (
					<>
						<View>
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
									<Text>{`${item.cli} - ${item.cliraz}\n`}</Text>
								</Text>
								<View style={{flexDirection: 'row', marginBottom: 0}}>
									<Text
										style={{
											...styles.title,
											color: theme.value.foregroundText,
											fontWeight: '500',
											width: '50%',
											marginBottom: 10
										}}
										allowFontScaling={false}
									>
										<Text allowFontScaling={false}>{`Lote: ${item.lot} \n`}</Text>
										<Text allowFontScaling={false}>{`Nº Rolo: ${item.rol} \n`}</Text>
									</Text>

									<Text
										style={{
											...styles.title,
											color: theme.value.foregroundText,
											fontWeight: '500',
											width: '50%',
											textAlign: 'right'
										}}
										allowFontScaling={false}
									>
										<Text allowFontScaling={false}>{`Quantidade: ${item.qtd} \n`}</Text>
										<Text allowFontScaling={false}>{`Volumes: ${item.vol} \n`}</Text>
									</Text>
								</View>
								
								<Text
									style={{
										...styles.title,
										color: theme.value.foregroundText,
										fontWeight: '500',
									}} allowFontScaling={false}>
									{`Observações: ${item.obs} \n`}
								</Text>
								
							</Pressable>
						</View>
					</>
				)}
				ItemSeparatorComponent={() => (
					<>
						<Separator />
					</>
				)}
			/>
			<View style={{ margin: 15, flexDirection: 'row', justifyContent: 'space-between'}}>
				<Button style={{ width: '48%', backgroundColor: '#be1c1c' }} onPress={ExcluirClick}>
					<Text
						style={{
							color: theme.value.primaryText,
							fontWeight: 'bold'
						}}
						allowFontScaling={false}
					>
						{'Excluir'}
					</Text>
				</Button>
				<Button style={{ width: '48%', backgroundColor: '#f0f0f0' }} 
					onPress={() => {
						setSelected(null)
						router.replace('../(separacao)')
					}}>
					<Text allowFontScaling={false}>Voltar</Text>
				</Button>
			</View>
		</Container>
	)
}
