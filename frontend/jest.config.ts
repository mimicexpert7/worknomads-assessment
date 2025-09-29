import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

const customJestConfig = {
    testEnvironment: "jest-environment-jsdom",
    setupFilesAfterEnv: [
        "@testing-library/jest-dom",
        "<rootDir>/tests/setup.ts",
    ],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
        "\\.(css|less|scss|sass)$": "<rootDir>/tests/__mocks__/styleMock.js",
        "\\.(jpg|jpeg|png|gif|webp|svg)$":
            "<rootDir>/tests/__mocks__/fileMock.js",
    },
    collectCoverageFrom: [
        "src/**/*.{ts,tsx}",
        "!src/app/api/**",
        "!src/styles/**",
        "!src/**/types.ts",
    ],
    coverageThreshold: {
        global: { statements: 90, branches: 85, functions: 90, lines: 90 },
    },
};

export default createJestConfig(customJestConfig);
