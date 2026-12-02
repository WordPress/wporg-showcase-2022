/**
 * ESLint config for the theme.
 *
 * wp-scripts only looks for a config next to the nearest package.json, so point it at the root
 * config that `npm run setup:tools` generates from wporg-repo-tools.
 */
module.exports = require( '../../../../eslint.config.js' );
