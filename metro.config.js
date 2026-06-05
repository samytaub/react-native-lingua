const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// We add className support explicitly via the wrappers in tw/, so the global
// polyfill isn't needed. (inlineVariables is left at its default — disabling it
// pulls in PlatformColor, which react-native-web doesn't implement, and our
// theme tokens are plain hex colors that don't need it.)
module.exports = withNativewind(config, {
  globalClassNamePolyfill: false,
});
