import { Box, IconButton } from "@mui/material";
import { categoryIcons } from "../../types/categoryIcons";

interface CategoryIconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

export default function RecommendationCategoryIconPicker({
  value,
  onChange,
}: CategoryIconPickerProps) {
  return (
    <Box className="flex flex-wrap gap-2 m-2">
      {Object.entries(categoryIcons).map(([name, Icon]) => (
        <IconButton
          key={name}
          onClick={() => onChange(name)}
          sx={{
            border: "1px solid",
            borderColor: value === name ? "primary.main" : "divider",
            backgroundColor: value === name ? "action.selected" : "transparent",
          }}
        >
          <Icon size={22} />
        </IconButton>
      ))}
    </Box>
  );
}
