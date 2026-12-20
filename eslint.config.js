import js from '@eslint/js';

export default [
    {
        ignores: [
            'node_modules/**',
            'dist/**',
        ],
    },

    {
        files: ['src/js/**/*.js'],

        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',

            globals: {
                console: 'readonly',
                window: 'readonly',
                document: 'readonly',
                CustomEvent: 'readonly',
                localStorage: 'readonly',
                fetch: 'readonly',
                URLSearchParams: 'readonly',
                setInterval: 'readonly',
                clearInterval: 'readonly',
                process: 'readonly',
            },
        },

        rules: {
            ...js.configs.recommended.rules,

            'no-console': 'off',
            'no-unused-vars': 'warn',
        },
    },
];
