/**
 * A small hand-picked icon set, drawn inline so the site needs no icon
 * dependency. Paths follow a 24px grid with a 1.75 stroke.
 */
import type { SVGProps } from "react";

export type IconName =
  | "arrow-up-right"
  | "arrow-right"
  | "arrow-left"
  | "arrow-down"
  | "menu"
  | "close"
  | "mail"
  | "file"
  | "github"
  | "linkedin";

const strokePaths: Partial<Record<IconName, string>> = {
  "arrow-up-right": "M7 17 17 7M8 7h9v9",
  "arrow-right": "M4 12h15M13 6l6 6-6 6",
  "arrow-left": "M20 12H5M11 6l-6 6 6 6",
  "arrow-down": "M12 4v15M6 13l6 6 6-6",
  menu: "M3 8h18M3 16h18",
  close: "M6 6l12 12M18 6 6 18",
  mail: "M3 6.5h18v11H3zM3.5 7l8.5 6.5L20.5 7",
  file: "M6 2.75h8L19 7.75V21.25H6zM13.5 3v5h5M9 13h7M9 17h5",
};

// Brand marks are filled shapes.
const fillPaths: Partial<Record<IconName, string>> = {
  github:
    "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  linkedin:
    "M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h3.96V21H3zm6.46 0h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.03c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21H9.46z",
};

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, ...rest }: IconProps) {
  const fill = fillPaths[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {fill ? (
        <path d={fill} fill="currentColor" />
      ) : (
        <path
          d={strokePaths[name]}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      )}
    </svg>
  );
}
