const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

// Step 1: Remove "svg" from asset files (like images)
defaultConfig.resolver.assetExts = defaultConfig.resolver.assetExts.filter(ext => ext !== 'svg');

// Step 2: Add "svg" to source files (like .js, .jsx)
defaultConfig.resolver.sourceExts.push('svg');

// Step 3: Tell React Native to use a special tool to understand svg files
defaultConfig.transformer = {
  ...defaultConfig.transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
};

// Step 4: Export this new updated config
module.exports = mergeConfig(defaultConfig, {});
