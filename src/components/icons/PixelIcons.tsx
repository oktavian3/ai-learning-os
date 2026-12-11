import { SVGProps } from "react";

/**
 * Custom 8x8 dot-matrix / pixel SVG icon set for NuraiLabs.
 * Grid cell legend:
 *   "." = empty
 *   "#" = currentColor (primary ink or inherited color)
 *   "B" = var(--accent, #1D4ED8) Technical Blue accent pixel
 */
const ICON_BITMAPS = {
  // --- 14 UI & Navigation Control Icons ---
  search: [
    "..###...",
    ".#...#..",
    ".#...#..",
    ".#...#..",
    "..###...",
    ".....#..",
    "......#.",
    ".......#",
  ],
  copy: [
    "#####...",
    "#...#...",
    "#..#####",
    "#..#...#",
    "####...#",
    "...#...#",
    "...#...#",
    "...#####",
  ],
  check: [
    "........",
    "......#.",
    ".....##.",
    "....##..",
    ".#.##...",
    "..##....",
    "...#....",
    "........",
  ],
  "arrow-right": [
    "........",
    "....#...",
    ".....#..",
    ".#######",
    ".....#..",
    "....#...",
    "........",
    "........",
  ],
  "arrow-left": [
    "........",
    "...#....",
    "..#.....",
    "#######.",
    "..#.....",
    "...#....",
    "........",
    "........",
  ],
  "arrow-up-right": [
    "..######",
    "......##",
    ".....#.#",
    "....#..#",
    "...#...#",
    "..#....#",
    ".#......",
    "........",
  ],
  menu: [
    "........",
    ".######.",
    "........",
    ".######.",
    "........",
    ".######.",
    "........",
    "........",
  ],
  close: [
    "........",
    ".#....#.",
    "..#..#..",
    "...##...",
    "...##...",
    "..#..#..",
    ".#....#.",
    "........",
  ],
  "chevron-down": [
    "........",
    "........",
    ".#....#.",
    "..#..#..",
    "...##...",
    "........",
    "........",
    "........",
  ],
  "chevron-right": [
    "........",
    "..#.....",
    "...#....",
    "....#...",
    "....#...",
    "...#....",
    "..#.....",
    "........",
  ],
  "motion-on": [
    "........",
    "..#.....",
    "..##....",
    "..###B..",
    "..###B..",
    "..##....",
    "..#.....",
    "........",
  ],
  "motion-off": [
    "........",
    ".##..##.",
    ".##..##.",
    ".##..##.",
    ".##..##.",
    ".##..##.",
    "........",
    "........",
  ],
  sidebar: [
    "########",
    "#.#....#",
    "#.#....#",
    "#.#....#",
    "#.#....#",
    "#.#....#",
    "#.#....#",
    "########",
  ],
  "checkbox-empty": [
    "........",
    ".######.",
    ".#....#.",
    ".#....#.",
    ".#....#.",
    ".#....#.",
    ".######.",
    "........",
  ],

  // --- 8 Core Module Icons + 6 Feature / Pipeline Icons (2-tone # + B) ---
  "brain-chip": [
    "..#..#..",
    ".######.",
    "##B##B##",
    ".#BBBB#.",
    ".#BBBB#.",
    "##B##B##",
    ".######.",
    "..#..#..",
  ],
  layers: [
    "...##...",
    ".##BB##.",
    "#......#",
    ".######.",
    "#......#",
    ".##BB##.",
    "...##...",
    "........",
  ],
  "json-schema": [
    "..#..#..",
    ".#....#.",
    ".#....#.",
    "#..BB..#",
    ".#....#.",
    ".#....#.",
    "..#..#..",
    "........",
  ],
  "mcp-plug": [
    ".#....#.",
    ".#....#.",
    "########",
    ".#BBBB#.",
    ".#BBBB#.",
    "..####..",
    "...##...",
    "...##...",
  ],
  "skill-file": [
    ".#####..",
    ".#...##.",
    ".#.BB.#.",
    ".#....#.",
    ".#.###.#",
    ".#....#.",
    ".######.",
    "........",
  ],
  "ide-code": [
    "........",
    "..#..#..",
    ".#....#.",
    "#..BB..#",
    "#..BB..#",
    ".#....#.",
    "..#..#..",
    "........",
  ],
  "swarm-nodes": [
    "...BB...",
    "...BB...",
    "..#..#..",
    ".#....#.",
    "##.##.##",
    "##.##.##",
    "........",
    "........",
  ],
  "eval-shield": [
    ".######.",
    "#......#",
    "#....B.#",
    "#...B..#",
    "#B.B...#",
    ".#B....#",
    "..#..#..",
    "...##...",
  ],
  "browser-agent": [
    "########",
    "#B.#...#",
    "########",
    "#..#...#",
    "#..##..#",
    "#..#B#.#",
    "#....#.#",
    "########",
  ],
  "model-route": [
    ".....BB.",
    "....#BB.",
    "...#....",
    "###.....",
    "...#....",
    "....###.",
    ".....##.",
    "........",
  ],
  "rag-db": [
    ".######.",
    "#..BB..#",
    ".######.",
    "#......#",
    ".######.",
    "#..BB..#",
    ".######.",
    "........",
  ],
  "workflow-pipe": [
    "##......",
    "##.##...",
    "....#...",
    "....BB..",
    "....BB..",
    "....#...",
    "....#.##",
    "......##",
  ],
  "glossary-book": [
    ".######.",
    "#.#....#",
    "#.#.BB.#",
    "#.#....#",
    "#.#.##.#",
    "#.#....#",
    ".######.",
    "........",
  ],
  "prompt-lab": [
    "########",
    "#......#",
    "#.B....#",
    "#..B...#",
    "#.B.##.#",
    "#......#",
    "########",
    "........",
  ],
} as const;

export type PixelIconName = keyof typeof ICON_BITMAPS;

interface PixelIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: PixelIconName;
  size?: number;
  label?: string;
}

export function PixelIcon({
  name,
  size = 16,
  className = "",
  label,
  ...rest
}: PixelIconProps) {
  const rows = ICON_BITMAPS[name];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 8 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      className={`pixel-art shrink-0 ${className}`.trim()}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      {...rest}
    >
      {rows.map((row, y) =>
        Array.from(row).map((cell, x) => {
          if (cell === ".") return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={cell === "B" ? "var(--accent, #1D4ED8)" : "currentColor"}
            />
          );
        }),
      )}
    </svg>
  );
}

const BRAND_MARK_MATRIX = [
  "KKKKKKKKKKKK",
  "KPPPPPPPPBBK",
  "KPPPPPPPPBBK",
  "KPKKPPPKKPPK",
  "KPKKKPPKKPPK",
  "KPKPKKPKKPPK",
  "KPKPPKKKKPPK",
  "KPKPPPKKKPPK",
  "KPKKPPPKKPPK",
  "KPKKPPPKKPPK",
  "KPPPPPPPPPPK",
  "KKKKKKKKKKKK",
] as const;

const BRAND_PALETTE: Record<string, string> = {
  K: "#141414",
  P: "#F6F5F0",
  B: "#1D4ED8",
};

export function NuraiPixelMark({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      className={`pixel-art shrink-0 ${className}`.trim()}
      aria-hidden="true"
    >
      {BRAND_MARK_MATRIX.map((row, y) =>
        Array.from(row).map((cell, x) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={1}
            height={1}
            fill={BRAND_PALETTE[cell]}
          />
        )),
      )}
    </svg>
  );
}
