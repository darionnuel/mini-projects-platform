module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  plugins: ["import"],
  extends: ["eslint:recommended", "plugin:import/recommended", "plugin:import/typescript", "prettier"],
  env: { node: true, es2022: true, jest: true },
  rules: {
    "import/order": ["warn", { "newlines-between": "always" }]
  }
};
