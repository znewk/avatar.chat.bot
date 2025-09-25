import { Box } from "@mui/material";

export function StatusDot({ color = "#4caf50" }: { color?: string }) {
  return (
    <Box sx={{
      width: 8, height: 8, borderRadius: "50%",
      bgcolor: color, boxShadow: `0 0 0 2px ${color}20`,
    }} />
  );
}
