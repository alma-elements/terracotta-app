import next from "eslint-config-next/core-web-vitals";
const config = [...next, { ignores: ["out/**", ".next/**", "research/**", "tests/e2e/**", "playwright-report/**"] }];
export default config;
