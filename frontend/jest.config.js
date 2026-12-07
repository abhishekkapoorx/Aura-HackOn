// jest.config.js
const nextJest = require('next/jest')

// Provide the path to your Next.js app to load next.config.js and .env files in your test environment
const createJestConfig = nextJest({
  dir: './',
})

// Add any custom config to be passed to Jest
/** @type {import('jest').Config} */
const customJestConfig = {
  // If you have a dedicated setup file for things like extending `expect`, uncomment the following line.
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  // Use the JS-DOM environment for testing React components
  testEnvironment: 'jest-environment-jsdom',
  testEnvironmentOptions: {
    url: "https://aura-amazon.vercel.app",
  },

  // Automatically clear mock calls and instances between every test
  clearMocks: true,

  // Module name mapping for absolute imports
  // `next/jest` handles the `src` directory automatically.
  // Add other aliases here if you have them.
  moduleNameMapper: {
    '^@/components/(.*)$': '<rootDir>/src/components/$1',
    '^@/lib/(.*)$': '<rootDir>/src/lib/$1',
    // Add any other aliases you use that are not under `src`
  },

  // Coverage configuration
  collectCoverage: true, // It's good practice to enable it via config
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    // Exclusions
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!src/app/layout.tsx',
    '!src/app/globals.css',
    '!src/lib/font.ts',
    '!src/lib/constants.ts',
    '!<rootDir>/out/**',
    '!<rootDir>/.next/**',
    '!<rootDir>/*.config.js',
    '!<rootDir>/coverage/**',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },

  // The testMatch patterns are handled by `next/jest` by default,
  // which looks for files ending in .test.js, .spec.js, .test.ts, etc.
  // You generally do not need to set this manually.

  // Your global setup/teardown files
  // globalSetup: '<rootDir>/tests/setup/global-setup.js',
  // globalTeardown: '<rootDir>/tests/setup/global-teardown.js',

  // Test timeout (if needed)
  testTimeout: 30000,

  verbose: true,
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig)