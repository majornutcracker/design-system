module.exports = {
  preset: "@react-native/jest-preset",
  setupFiles: ["./test/setup.js"],
  // Yarn hoists React Native to the root of the monorepo.
  transformIgnorePatterns: [
    "node_modules/(?!((@react-native|react-native|@react-native-community)(-[^/]+)?|react-native-svg)/)",
  ],
};
