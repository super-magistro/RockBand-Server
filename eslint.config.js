import js from '@eslint/js';

export default [
    {
        ...js.configs.recommended,
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                // Browser globals
                window: "readonly",
                document: "readonly",
                navigator: "readonly",
                console: "readonly",
                // Node.js globals
                process: "readonly",
                global: "readonly",
                Buffer: "readonly",
                __dirname: "readonly",
                __filename: "readonly",
                module: "readonly",
                require: "readonly",
                exports: "readonly"
            }
        },
        rules: {
            // Your custom rules go here
        }
    },
    {
        files: [".eslintrc.{js,cjs}"],
        languageOptions: {
            sourceType: "script",
            globals: {
                module: "readonly",
                require: "readonly",
                exports: "readonly"
            }
        }
    }
];