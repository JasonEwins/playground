module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            // More specific aliases must come before the generic '@' alias
            '@/assets': './assets',
            '@/features': './src/modules/features',
            '@/components': './src/components',
            '@/modules': './src/modules',
            '@/hooks': './src/hooks',
            '@': './src',
          },
          extensions: [
            '.ios.ts',
            '.android.ts',
            '.ts',
            '.ios.tsx',
            '.android.tsx',
            '.tsx',
            '.jsx',
            '.js',
            '.json',
            '.png',
            '.jpg',
          ],
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
