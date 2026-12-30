import type { ReactNode } from "react";

/*
 * The system draws outline icons in a 24 px box with a 2 px stroke. In a real
 * project use a library such as @tabler/icons-react.
 */
function Outline({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const PlusIcon = () => (
  <Outline>
    <path d="M12 5v14M5 12h14" />
  </Outline>
);

export const SearchIcon = () => (
  <Outline>
    <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M21 21l-6 -6" />
  </Outline>
);

export const ArrowRightIcon = () => (
  <Outline>
    <path d="M5 12h14M13 18l6 -6M13 6l6 6" />
  </Outline>
);

export const DotsIcon = () => (
  <Outline>
    <path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  </Outline>
);

export const CopyIcon = () => (
  <Outline>
    <path d="M8 10a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z" />
    <path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2" />
  </Outline>
);

export const FolderIcon = () => (
  <Outline>
    <path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2" />
  </Outline>
);
