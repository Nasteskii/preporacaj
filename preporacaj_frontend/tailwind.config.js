/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    colors: {
      white: "#FFFFFF",
      black: "#000000",
      transparent: "transparent",
      current: "currentColor",

      primary: {
        DEFAULT: "var(--color-primary)",
        light: "#9668C0",
        dark: "#542B8C",
        hover: "#542B8C",
        "dark-mode": "#8052AA",
        "dark-mode-hover": "#9668C0",
      },

      secondary: {
        DEFAULT: "#8052AA",
        light: "#C5A0E8",
      },

      background: "var(--color-background)",
      appbar: "var(--color-appbar)",
      sidebar: {
        DEFAULT: "var(--color-sidebar)",
        active: "var(--color-sidebar-active)",
      },
      surface: "var(--color-surface)",
      dialog: "var(--color-dialog)",
      backdrop: "var(--color-backdrop)",

      table: {
        DEFAULT: "var(--color-table)",
        header: "var(--color-table-header)",
      },

      border: "var(--color-border)",

      text: {
        primary: "var(--color-text-primary)",
        secondary: "var(--color-text-secondary)",
        disabled: "var(--color-text-disabled)",
      },

      input: {
        background: "var(--color-input-background)",
        border: "var(--color-input-border)",
        focus: "var(--color-input-focus)",
      },

      button: {
        primary: "var(--color-button-primary)",
        "primary-hover": "var(--color-button-primary-hover)",
        "primary-text": "var(--color-button-primary-text)",

        cancel: "var(--color-button-cancel)",
        "cancel-hover": "var(--color-button-cancel-hover)",
        "cancel-text": "var(--color-button-cancel-text)",
      },

      sidebarIcon: "var(--color-sidebar-icon)",

      success: "var(--color-success)",
      warning: "var(--color-warning)",
      error: "var(--color-error)",
      info: "var(--color-info)",

      // transparent: "transparent",
      // current: "currentColor",
      // black: "#25212B",
      // "full-black": "#000000",
      // "deep-charcoal": "15131B",
      // "dark-charcoal": "211D29",
      // "darker-charcoal": "191620",
      // blue: "#1fb6ff",
      // purple: "#800080",
      // "deep-purple": "#6D3BA5",
      // "dark-purple": "#4A148C",
      // "medium-purple": "#E6D8F5",
      // "light-purple": "#F8F7FC",
      // "muted-purple": "3B2B4D",
      // "medium-dark-purple": "8052AA",
      // pink: "#ff49db",
      // orange: "#ff7849",
      // green: "#13ce66",
      // yellow: "#ffc82c",
      // gray: "#8492a6",
      // "gray-dark": "#273444",
      // "gray-light": "#d3dce6",
      // white: "#ffffff",
      // midnight: "#121063",
      // violet: "#7e30e1",
      // metal: "#565584",
      // tahiti: "#3ab7bf",
      // silver: "#f3f8ff",
      // "bubble-gum": "#ff77e9",
      // bermuda: "#78dcca",
    },
    extend: {},
  },
  plugins: [],
};
