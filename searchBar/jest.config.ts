import type { Config } from "jest";

const config: Config = {
    // Use ts-jest to transform TypeScript files
    preset: "ts-jest",

    // jsdom simulates a browser environment (needed for React hooks / DOM APIs)
    testEnvironment: "jest-environment-jsdom",

    // Runs after the test framework is installed into the environment.
    // Imports @testing-library/jest-dom to extend Jest with DOM-aware matchers:
    // .toBeInTheDocument(), .toHaveTextContent(), .toBeDisabled(), etc.
    setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],

    // Where to look for tests
    testMatch: ["**/__tests__/**/*.test.(ts|tsx)"],

    // Mirrors Vite's resolve.alias — lets you use @/ imports in tests too
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
    },

    // Coverage (run: npx jest --coverage)
    collectCoverageFrom: [
        "src/**/*.{ts,tsx}",
        "!src/**/*.d.ts",
        "!src/main.tsx",
        "!src/vite-env.d.ts",
    ],
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80,
        },
    },
};

export default config;
