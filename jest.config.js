/* eslint-env node */
/* eslint-disable no-undef */
// jest.config.js
module.exports = {
    // Indique où se trouvent les tests (par défaut __tests__ ou fichiers *.test.js)
    testMatch: ["**/__tests__/**/*.js?(x)", "**/?(*.)+(spec|test).js?(x)"],

    // Activer la collecte de couverture
    collectCoverage: true,

    // Dossier où Jest va stocker la couverture
    coverageDirectory: "coverage",

    // Format du rapport de couverture
    coverageReporters: ["lcov", "text"],

    // Quels fichiers inclure pour la couverture (ton code source)
    collectCoverageFrom: [
        "src/**/*.js", // tout le code dans src/
        "!src/**/index.js" // optionnel : exclure certains fichiers
    ],

    // Configuration optionnelle : transformer ES6/JSX si nécessaire
    transform: {
        "^.+\\.js$": "babel-jest"
    },

    // Optionnel : verbose pour avoir plus de détails sur les tests
    verbose: true,
};
