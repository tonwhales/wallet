module.exports = function (api) {
  const babelEnv = api.env();

  const plugins = [
    [
      'module-resolver',
      {
        alias: {
          '@assets': './assets',
          'crypto': 'react-native-quick-crypto',
          'buffer': '@craftzdog/react-native-buffer'
        },
      },
    ],
  ];

  if (babelEnv !== 'development') {
    plugins.push(['transform-remove-console']);
  }

  plugins.push('react-native-reanimated/plugin');
  return {
    presets: [['babel-preset-expo', { reanimated: false }]],
    plugins: plugins
  };
};
