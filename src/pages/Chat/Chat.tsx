import { AvatarPanel } from "../../components/AvatarPanel";
import { ChatPanel } from "../../components/ChatPanel";
import { Grid } from "@mui/material";
import bg from "../../assets/bg.jpg"

export const Chat = () => (
  <Grid container spacing={2} sx={{ p: 2 }}>
    <Grid item xs={12} md={6} lg={4}>
      <AvatarPanel />
    </Grid>
    <Grid item xs={12} md={6} lg={8}>
      <ChatPanel />
    </Grid>
  </Grid>
);
