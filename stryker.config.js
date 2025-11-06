/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  packageManager: "npm",
  testRunner: "vitest",
  vitest: {
    configFile: "vitest.config.js",
  },
  coverageAnalysis: "perTest",
  mutate: ["src/**/*.ts", "!src/**/*.test.ts", "!src/**/*.spec.ts"],
  reporters: ["html", "clear-text", "progress"],
  htmlReporter: {
    fileName: "mutation-report.html",
  },
  thresholds: {
    high: 80,
    low: 60,
    break: 50,
  },
};
