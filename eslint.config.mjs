export default [
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        browser: true,
        node: true
      }
    },
    rules: {
      "semi": "error"
    }
  },
  {
    // Vite serves these files to the browser, where the names of Node.js and webpack do not exist
    files: ["src/**/*.js"],
    ignores: ["src/pages.js"],
    rules: {
      "no-restricted-globals": ["error", "module", "require", "exports", "process", "global", "__dirname", "__filename"]
    }
  }
];
