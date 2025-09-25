import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0A3151" },
    secondary: { main: "#285B81" },
    background: {
      default: "#F5F7FA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0A0E12",
      secondary: "#5B6674",
    },
    divider: "rgba(10,14,18,0.08)",
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: [
      "Roboto",
      "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto",
      "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue",
      "sans-serif",
    ].join(","),
    h5: { fontWeight: 700, letterSpacing: 0.2 },
    body2: { lineHeight: 1.45 },
  },
  components: {
    MuiCard: { styleOverrides: { root: { borderColor: "rgba(10,14,18,0.08)" } } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiIconButton: { styleOverrides: { root: { borderRadius: 10 } } },
    MuiPaper: { styleOverrides: { root: { borderRadius: 12 } } },
  },
});
