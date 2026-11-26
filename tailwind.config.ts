import type { Config } from "tailwindcss";

/**
 * Tailwind is a thin layer over styles/tokens.css.
 * Default palette / spacing / radius are REPLACED (not extended) so off-system values can't sneak in.
 */
const v = (name: string) => `var(--${name})`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    screens: { sm: "480px", md: "768px", lg: "1024px", xl: "1280px" },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      bg: v("c-bg"),
      surface: { 1: v("c-surface-1"), 2: v("c-surface-2") },
      ink: { DEFAULT: v("c-text"), 2: v("c-text-2"), muted: v("c-muted") },
      line: v("c-line"),
      accent: {
        DEFAULT: v("c-accent"),
        hover: v("c-accent-hover"),
        soft: v("c-accent-soft"),
        text: v("c-accent-text"),
        on: v("c-on-accent"),
      },
      success: v("c-success"),
      error: v("c-error"),
      focus: v("c-focus"),
    },
    fontFamily: { display: v("font-display"), sans: v("font-text") },
    fontSize: {
      xs: [v("fs-xs"), { lineHeight: "1.5" }],
      sm: [v("fs-sm"), { lineHeight: "1.5" }],
      base: [v("fs-base"), { lineHeight: v("lh-body") }],
      md: [v("fs-md"), { lineHeight: "1.45" }],
      lg: [v("fs-lg"), { lineHeight: "1.3" }],
      xl: [v("fs-xl"), { lineHeight: v("lh-heading") }],
      "2xl": [v("fs-2xl"), { lineHeight: v("lh-heading") }],
      "3xl": [v("fs-3xl"), { lineHeight: "1.1" }],
      "4xl": [v("fs-4xl"), { lineHeight: v("lh-display") }],
      display: [v("fs-display"), { lineHeight: v("lh-display"), letterSpacing: "-0.02em" }],
      "display-2": [v("fs-display-2"), { lineHeight: "1.1", letterSpacing: "-0.015em" }],
    },
    spacing: {
      px: "1px",
      0: v("s-0"),
      0.5: v("s-0_5"),
      1: v("s-1"),
      2: v("s-2"),
      3: v("s-3"),
      4: v("s-4"),
      5: v("s-5"),
      6: v("s-6"),
      8: v("s-8"),
      10: v("s-10"),
      12: v("s-12"),
      16: v("s-16"),
      20: v("s-20"),
      gutter: v("gutter"),
      "pad-x": v("pad-x"),
    },
    borderRadius: { none: "0", sm: v("r-sm"), md: v("r-md"), lg: v("r-lg"), full: v("r-full") },
    boxShadow: { none: "none", 1: v("e-1"), 2: v("e-2"), 3: v("e-3") },
    transitionDuration: { fast: v("d-fast"), DEFAULT: v("d-base"), base: v("d-base"), slow: v("d-slow") },
    transitionTimingFunction: { DEFAULT: v("ease"), ease: v("ease") },
    extend: {
      maxWidth: { container: v("container"), measure: v("measure") },
      minHeight: { tap: "48px" },
      minWidth: { tap: "48px" },
      height: { tap: "48px" },
      zIndex: { nav: "50", bar: "40", over: "10" },
    },
  },
  plugins: [],
};

export default config;
