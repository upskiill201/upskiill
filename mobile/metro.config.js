// The app shares Teyro's pure lesson and path rules with the website
// (../frontend/lib), so grading, retries and unlocking can never disagree.
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.watchFolders = [...(config.watchFolders ?? []), path.resolve(__dirname, '../frontend/lib')];
// Shared files resolve packages from this app, never from the website's install.
config.resolver.nodeModulesPaths = [path.resolve(__dirname, 'node_modules')];

module.exports = config;
