import {
  FormControl,
  InputLabel,
  MenuItem,
  Select
} from "@mui/material";

export function NotificationFilter({
  value,
  onChange
}) {

  return (

    <FormControl fullWidth>

      <InputLabel>
        Notification Type
      </InputLabel>

      <Select
        value={value || ""}
        label="Notification Type"
        onChange={(e) =>
          onChange(e.target.value)
        }
      >

        <MenuItem value="">
          All
        </MenuItem>

        <MenuItem value="Event">
          Event
        </MenuItem>

        <MenuItem value="Result">
          Result
        </MenuItem>

        <MenuItem value="Placement">
          Placement
        </MenuItem>

      </Select>

    </FormControl>
  );
}