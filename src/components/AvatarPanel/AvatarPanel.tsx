import { observer } from "mobx-react-lite";
import { Box, Button, Card, CardContent, Divider, Stack, Tooltip, Typography } from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import avatar from "../../assets/aila-photo.png";
import { useStore } from "../../hooks/useStore";
import { StatusDot } from "../StatusDot";

const ring = (speaking: boolean) => ({
  width: "100%",
  height: 520,
  borderRadius: 14,
  bgcolor: "background.default",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mb: 2,
  position: "relative",
  outline: speaking ? "3px solid #285B81" : "1px solid rgba(10,14,18,0.08)",
  boxShadow: speaking ? "0 0 0 8px rgba(40,91,129,.10)" : "none",
  transition: "all .2s ease",
});

export const AvatarPanel = observer(() => {
  const { ChatStore } = useStore();
  const { recognizing, startDictation, stopDictation, muted, toggleMute, speaking } = ChatStore;

  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent sx={{ pb: 2 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="h5">Ассистент</Typography>
          <Stack direction="row" gap={1} alignItems="center">
            <StatusDot color={speaking ? "#4caf50" : "#9e9e9e"} />
            <Typography variant="caption" color="text.secondary">
              {speaking ? "Говорит" : "Готов"}
            </Typography>
          </Stack>
        </Stack>

        <Box sx={ring(speaking)}>
          <Box
            component="img"
            src={avatar}
            alt="AI Avatar"
            sx={{
              width: "90%", height: 480, borderRadius: 14, objectFit: "cover",
              transform: speaking ? "scale(1.02)" : "scale(1)",
              transition: "transform .2s ease",
              boxShadow: "0 4px 24px rgba(10,14,18,0.10)"
            }}
          />
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            fullWidth
            variant="contained"
            color={recognizing ? "warning" : "primary"}
            startIcon={recognizing ? <MicOffIcon /> : <MicIcon />}
            onClick={() => (recognizing ? stopDictation() : startDictation())}
          >
            {recognizing ? "Стоп диктовка" : "Диктовка"}
          </Button>

          <Tooltip title={muted ? "Включить озвучку ответов" : "Выключить озвучку ответов"}>
            <Button
              fullWidth
              variant="outlined"
              color="inherit"
              startIcon={muted ? <VolumeOffIcon /> : <VolumeUpIcon />}
              onClick={toggleMute}
            >
              {muted ? "Мьют" : "Звук"}
            </Button>
          </Tooltip>
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Typography variant="body2" color="text.secondary">
          Подскажите голосом или напишите справа. <br />
          Горячие фразы под полем ввода.
        </Typography>
      </CardContent>
    </Card>
  );
});
