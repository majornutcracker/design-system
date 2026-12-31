// Native views do not exist in Jest: plain ones are enough to test behavior.
jest.mock("react-native-svg", () => {
  const { createElement } = jest.requireActual("react");
  const { View } = jest.requireActual("react-native");
  // Tests find the picture by its address.
  const SvgUri = ({ uri }) => createElement(View, { testID: uri });

  return { __esModule: true, default: View, Path: View, SvgUri };
});
