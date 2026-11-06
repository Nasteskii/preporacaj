import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { FC } from "react";

export type SelectOption = {
  value: string | number;
  label: string;
};

type Props = {
  label: string;
  value: string | number;
  onChange: (value: string | number) => void;
  options?: SelectOption[];
  fullWidth?: boolean;
};

const Dropdown: FC<Props> = ({ label, value, onChange, options }) => {
  return (
    <div className="mt-4">
      <FormControl fullWidth>
        <InputLabel
          color="secondary"
          sx={{
            color: "white",
            "&.Mui-focused": { color: "white" },
          }}
        >
          {label}
        </InputLabel>
        <Select
          value={value}
          label={label}
          onChange={(e) => onChange(e.target.value as string | number)}
          color="secondary"
          sx={{
            color: "white",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "white",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "white",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "purple",
            },
            "& .MuiSvgIcon-root": {
              color: "white",
            },
            backgroundColor: "transparent",
          }}
          MenuProps={{
            slotProps: {
              paper: {
                sx: {
                  backgroundColor: "#273444",
                  color: "white",
                  borderRadius: "8px",
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.5)",
                },
              },
            },
          }}
        >
          {options?.map((opt) => (
            <MenuItem
              key={opt.value}
              value={opt.value}
              sx={{
                color: "white",
                "&.Mui-selected": {
                  backgroundColor: "#273444 !important",
                },
                "&:hover": {
                  backgroundColor: "#32465a !important",
                },
              }}
            >
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
};

export default Dropdown;
