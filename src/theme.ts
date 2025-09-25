import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    // насыщенный корпоративный синий + более тёмный оттенок
    primary: { main: "#165DDF", dark: "#0E44A8", light: "#1F74FF", contrastText: "#FFFFFF" },
    secondary: { main: "#2F8BFF" },
    // «карточки» белые, как на макете
    background: { default: "#0E44A8", paper: "#FFFFFF" },
    text: { primary: "#0B1220", secondary: "#5C6877" },
    divider: "rgba(13, 26, 54, 0.10)",
  },

  shape: { borderRadius: 20 },

  typography: {
    fontFamily: [
      "Roboto",
      "-apple-system","BlinkMacSystemFont","Segoe UI","Roboto",
      "Oxygen","Ubuntu","Cantarell","Fira Sans","Droid Sans","Helvetica Neue",
      "sans-serif",
    ].join(","),
    h4: { fontWeight: 800 },
    h5: { fontWeight: 800, letterSpacing: 0.2 },
    button: { textTransform: "none", fontWeight: 600 },
    body2: { lineHeight: 1.45 },
  },

  components: {
    // глобальный фон страницы: градиент + синий паттерн
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            "linear-gradient(145deg, #104FBF 0%, #0E44A8 40%, #0A3491 100%)",
          backgroundAttachment: "fixed",
          // паттерн поверх градиента
          backgroundImage:
            "linear-gradient(145deg, #104FBF 0%, #0E44A8 40%, #0A3491 100%), url('/brand/bg-blue.png')",
          backgroundRepeat: "no-repeat, repeat",
          backgroundSize: "cover, 600px 600px",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: "0 12px 30px rgba(10, 26, 61, 0.10)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderColor: "rgba(13, 26, 54, 0.08)",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 28, paddingLeft: 18, paddingRight: 18 },
        containedPrimary: {
          boxShadow: "0 10px 24px rgba(22,93,223,0.28)",
          ":hover": { boxShadow: "0 10px 28px rgba(22,93,223,0.36)" },
        },
        outlined: {
          borderColor: "rgba(13, 26, 54, 0.16)",
          ":hover": { borderColor: "#165DDF", backgroundColor: "rgba(22,93,223,0.06)" },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { borderRadius: 16 } },
    },
    MuiChip: {
      styleOverrides: {
        outlined: { borderColor: "rgba(13, 26, 54, 0.16)" },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          // мягкая «капсула» как на макете для поля ввода
          "& .MuiInputBase-root": {
            background: "#FFFFFF",
            borderRadius: 16,
            paddingLeft: 8,
            paddingRight: 8,
          },
        },
      },
    },
  },
});
