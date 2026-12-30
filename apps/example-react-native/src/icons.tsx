import type { IconComponent } from "@majornutcracker/design-system-react-native";
import Svg, { Path } from "react-native-svg";

/*
 * The system draws outline icons in a 24 px box with a 2 px stroke. In a real
 * project use a library such as @tabler/icons-react-native.
 */
function outline(...paths: string[]): IconComponent {
  return function OutlineIcon({ size, color }) {
    return (
      <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths.map((d) => (
          <Path key={d} d={d} />
        ))}
      </Svg>
    );
  };
}

export const PlusIcon = outline("M12 5v14", "M5 12h14");
export const SearchIcon = outline(
  "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",
  "M21 21l-6 -6",
);
export const ArrowRightIcon = outline("M5 12h14", "M13 18l6 -6", "M13 6l6 6");
export const FolderIcon = outline(
  "M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2",
);
