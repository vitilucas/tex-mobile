/* Dependencies */
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
	header: {
		justifyContent: 'center',
		minHeight: 100,
		padding: 16,
	},
	title: {
		fontSize: 16,
		fontWeight: 'bold',
	},
	description: {
		fontSize: 14,
	},
	list: {
		flex: 1,
	},
	item: {
		fontWeight: 'bold',
	},
	searchbar: {
		padding: 8,
	},
	// item: {
	// 	margin: 8,
	// },
	// title: {
	// 	fontSize: 16,
	// },
	titleBold: {
		fontSize: 16,
		fontWeight: 'bold',
	},
	info: {
		fontSize: 16,
	},
	infoBold: {
		fontSize: 16,
		fontWeight: 'bold',
	},
	buttons: {
		gap: 10,
	},
	buttonDelete: {
		width: '30%',
		margin: 10,
	},
	floating: {
		bottom: 10,
		justifyContent: 'flex-end',
		position: 'absolute',
		right: 0,
	},
})
