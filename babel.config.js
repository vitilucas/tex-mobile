module.exports = function (api) {
	api.cache(true)
	return {
		presets: ['babel-preset-expo'],
		plugins: [
			'react-native-reanimated/plugin',
			[
				'module-resolver',
				{
					alias: {
						'@/assets': './assets',
						'@/components': './src/components',
						'@/contexts': './src/contexts',
						'@/database': './src/database',
						'@/functions': './src/functions',
						'@/lib': './lib/components',
					},
				},
			],
		],
	}
}
