import { IconButton, Tooltip } from "@mui/material";
import { FiMoon, FiSun } from "react-icons/fi";
import { useAppTheme } from "../../ThemeContext";

const ThemeToggleSwitch = () => {
  const { mode, toggleTheme } = useAppTheme();

  return (
    <Tooltip title={mode === "dark" ? "Light mode" : "Dark mode"}>
      <IconButton onClick={toggleTheme} color="inherit">
        {mode === "dark" ? <FiSun /> : <FiMoon />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggleSwitch;
