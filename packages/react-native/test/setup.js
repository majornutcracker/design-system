// Native views do not exist in Jest: plain ones are enough to test behavior.
jest.mock("react-native-svg", () => {
  const { View } = jest.requireActual("react-native");

  return { __esModule: true, default: View, Path: View };
});
