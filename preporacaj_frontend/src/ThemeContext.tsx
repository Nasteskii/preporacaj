import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createTheme,
  ThemeProvider as MuiThemeProvider,
  CssBaseline,
} from "@mui/material";

type ThemeMode = "light" | "dark";

interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useAppTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useAppTheme must be used within ThemeProvider");
  }

  return context;
};

export const AppThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode((current) => (current === "light" ? "dark" : "light"));
  };

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === "dark" ? "#8052AA" : "#6D3BA5",
            light: mode === "dark" ? "#B68AD9" : "#9668C0",
            dark: "#542B8C",
            contrastText: "#FFFFFF",
          },
          secondary: {
            main: mode === "dark" ? "#C5A0E8" : "#8052AA",
          },
          background: {
            default: mode === "dark" ? "#15131B" : "#F8F7FC",
            paper: mode === "dark" ? "#211D29" : "#FFFFFF",
          },
          text: {
            primary: mode === "dark" ? "#F2EEF6" : "#25212B",
            secondary: mode === "dark" ? "#B4AABF" : "#77717E",
            disabled: mode === "dark" ? "#77717F" : "#AAA4B0",
          },
          divider: mode === "dark" ? "#39313F" : "#E5DFEB",
          success: {
            main: mode === "dark" ? "#81C784" : "#2E7D32",
          },
          warning: {
            main: mode === "dark" ? "#FFB74D" : "#ED6C02",
          },
          error: {
            main: mode === "dark" ? "#EF9A9A" : "#D32F2F",
          },
          info: {
            main: mode === "dark" ? "#64B5F6" : "#0288D1",
          },
        },
      }),
    [mode],
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
