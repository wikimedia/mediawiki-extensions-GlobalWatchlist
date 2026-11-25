'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	modules: [ 'modules/**' ],
	qunit: [ 'tests/qunit/**' ],
	selenium: [ 'tests/selenium/**' ]
};

// Was modules/.eslintrc.json
const modulesConfig = [
	wikimedia( 'client', 'jquery', 'mediawiki' ),
	{
		rules: {
			'jsdoc/no-undefined-types': 'warn',
			'no-jquery/no-internal-array-methods': 'warn'
		}
	}
];

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/',
		'docs/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Configuration files, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.modules,
		extends: [ modulesConfig ]
	},

	// Tests
	{
		files: rootDirs.qunit,
		extends: [ modulesConfig, wikimedia( 'qunit' ) ],
		languageOptions: {
			sourceType: 'commonjs'
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module'
		}
	}
] );
