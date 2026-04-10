import type { Config } from "tailwindcss";

/**
 * Token gốc cho FitConnect AI — khi MCP đọc được file Figma, chỉnh lại
 * các giá trị colors / fontFamily / spacing cho khớp design.
 */
const config: Config = {
  theme: {
    extend: {
      colors: {
        /** FitConnect — Trang chủ Figma node 89:1211 */
        fc: {
          primary: "#2a52e2",
          primaryDark: "#2952e2",
          green: "#74c40e",
          btn: "#3348ff",
          header: "#f5f5f5",
          ink: "#14181f",
          borderSoft: "#dce0e5",
          bgFrom: "#e4f9ff",
          bgTo: "#e0f8ff",
        },
        /** Dashboard Chatbot — Figma node 36:9094 */
        dash: {
          text: "#2d2d2d",
          muted: "#72777b",
          n100: "#f7f8f9",
          n200: "#e7eaee",
          white: "#ffffff",
          black: "#000000",
          tab: "#8280ff",
          green: "#0fca7a",
          yellow: "#fbc62f",
          page: "#121212",
        },
        fit: {
          bg: "#0a0e14",
          surface: "#12181f",
          "surface-elevated": "#161e28",
          border: "#1e2836",
          muted: "#8b9cad",
          "muted-soft": "#5c6b7a",
          primary: "#2ee6a6",
          "primary-hover": "#26d194",
          "primary-muted": "rgba(46, 230, 166, 0.12)",
          accent: "#ff6b4a",
          "accent-hover": "#ff5533",
          warning: "#fbbf24",
        },
      },
      fontFamily: {
        roboto: ["Roboto", "Inter", "system-ui", "sans-serif"],
        lexend: ["Lexend", "system-ui", "sans-serif"],
        pacifico: ["Pacifico", "cursive"],
        lato: ["Lato", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
        display: [
          '"Plus Jakarta Sans"',
          "Inter",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-md": ["2.25rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.55" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 4px 24px rgba(0, 0, 0, 0.35)",
        glow: "0 0 40px rgba(46, 230, 166, 0.15)",
        /** elevation/100 — Figma */
        dash: "0 8px 64px rgba(15, 34, 67, 0.06), 0 0 1px rgba(15, 34, 67, 0.08)",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
};

export default config;
