module.exports = {
  extends: ['@ahgora/config/eslint'],
  env: {
    browser: true,
    es2022: true,
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
