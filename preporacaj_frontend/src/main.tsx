import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { AppThemeProvider } from "./ThemeContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <AppThemeProvider>
    <App />
  </AppThemeProvider>,
);
