/* Dependencies */
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Container, useTheme } from '@hproinformatica/hpro-components'
import { DrawerActions } from '@react-navigation/native'
import { useNavigation } from 'expo-router'
import React from 'react'
import { Image, View } from 'react-native'

/* Components */
import { styles } from './styles'

export default function DrawerHome() {
	/* Contexts */
	const navigation = useNavigation()
	const theme = useTheme()

	return (
		<>
			<Container
				title={'Início'}
				icon={
					<MaterialCommunityIcons
						color={theme.value.primaryText}
						name={'menu'}
						borderRadius={30}
						size={30}
						onPress={() => {
							navigation.dispatch(DrawerActions.toggleDrawer())
						}}
					/>
				}
			>
				<View
					style={{
						backgroundColor: theme.value.background,
						flex: 1,
					}}
				>
					<Image
						resizeMode={'contain'}
						source={require('@/assets/images/home.vertical.png')}
						style={styles.logo}
					/>
				</View>
			</Container>
		</>
	)
}
