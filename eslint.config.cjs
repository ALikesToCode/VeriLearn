const coreWebVitals = require("eslint-config-next/core-web-vitals");

module.exports = [
  { ignores: ["node_modules/**", ".next/**", "out/**"] },
  ...coreWebVitals
];
