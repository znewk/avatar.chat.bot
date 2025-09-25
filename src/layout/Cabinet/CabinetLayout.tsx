import { Outlet } from "react-router-dom";
import { Box, Container } from "@mui/material";
import bg from "../../assets/bg.jpg";

export const CabinetLayout = () => {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        // фиксируем фон под контентом
        position: "relative",
        "&::before": {
          content: '""',
          position: "fixed",
          inset: 0,
          zIndex: -1,
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        },
      }}
    >
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Контент поверх фона */}
        <Container maxWidth="xl" sx={{ py: 2 }}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};
