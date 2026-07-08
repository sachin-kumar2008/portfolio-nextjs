import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F0E4",
        paper2: "#ECE4D0",
        card: "#FBF8F1",
        ink: "#242019",
        muted: "#736B5C",
        line: "#DCD2B8",
        mustard: "#E7B531",
        teal: "#1F6F63",
        coral: "#E2664A",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        hand: ["var(--font-hand)"],
      },
      rotate: {
        "1.5": "1.5deg",
        "-1.5": "-1.5deg",
        "2.5": "2.5deg",
        "-2.5": "-2.5deg",
      },
    },
  },
  plugins: [],
};
export default config;
