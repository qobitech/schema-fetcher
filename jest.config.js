module.exports = {
  testMatch: ["**/__tests__/**/*.test.js", "**/__tests__/**/*.spec.js"],
  testPathIgnorePatterns: ["/node_modules/"],
  transform: {
    "^.+\\.js$": "babel-jest",
  },
  testEnvironment: "jsdom", // Switch to jsdom
}
