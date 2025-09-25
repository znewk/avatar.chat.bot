import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Box, Container } from "@mui/material";

export const CabinetLayout = () => {

  return (
    <Box component="main" sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0A3151" }}>
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* Content */}
        <Box sx={{ flex: 1, bgcolor: "#F7F9FC" }}>
          <Container maxWidth="xl" sx={{ py: 2 }}>
            <Outlet />
          </Container>
        </Box>

      </Box>
    </Box>
  );
}
