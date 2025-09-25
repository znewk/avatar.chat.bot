import { observer } from "mobx-react-lite";
import {
  Box, Card, CardContent, Stack, Typography, IconButton, Tooltip
} from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import avatar from "../../assets/aila-photo.png";
import { useStore } from "../../hooks/useStore";
import { StatusDot } from "../StatusDot";

const containerSx = {
  height: "100%",
  bgcolor: "primary.main",
  color: "primary.contrastText",
  border: "none",
};

const ring = (speaking: boolean) => ({
  width: "100%",
  height: 520,
  borderRadius: 24,
  bgcolor: "rgba(255,255,255,0.06)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mb: 3,
  position: "relative",
  outline: speaking ? "3px solid rgba(255,255,255,0.45)" : "1px solid rgba(255,255,255,0.20)",
  boxShadow: speaking ? "0 0 0 10px rgba(255,255,255,0.12)" : "none",
  transition: "all .2s ease",
});

const roundButtonSx = {
  width: 84,
  height: 84,
  borderRadius: "50%",
  bgcolor: "#FFFFFF",
  color: "primary.main",
  boxShadow: "0 10px 22px rgba(0,0,0,.18)",
  "&:hover": { bgcolor: "#F6F8FF" },
};

export const AvatarPanel = observer(() => {
  const { ChatStore } = useStore();
  const { recognizing, startDictation, stopDictation, muted, toggleMute, speaking } = ChatStore;

  return (
    <Card sx={containerSx}>
      <CardContent sx={{ pb: 2 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            Ассистент
          </Typography>
          <Stack direction="row" gap={1} alignItems="center">
            <StatusDot color={speaking ? "#9EFFA0" : "#D1D6E0"} />
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,.85)" }}>
              {speaking ? "Говорит" : "Готов"}
            </Typography>
          </Stack>
        </Stack>

        <Box sx={ring(speaking)}>
          <Box
            component="img"
            src={avatar}
            alt="Ассистент"
            sx={{
              width: "88%",
              height: 480,
              borderRadius: 20,
              objectFit: "cover",
              transform: speaking ? "scale(1.02)" : "scale(1)",
              transition: "transform .2s ease",
              boxShadow: "0 8px 30px rgba(0,0,0,.25)",
            }}
          />
        </Box>

        {/* Круглые белые кнопки */}
        <Stack direction="row" spacing={3} justifyContent="center" sx={{ mb: 2 }}>
          <Tooltip title={recognizing ? "Стоп диктовка" : "Начать диктовку"}>
            <IconButton
              onClick={() => (recognizing ? stopDictation() : startDictation())}
              sx={roundButtonSx}
            >
              {recognizing ? <MicOffIcon fontSize="large" /> : <MicIcon fontSize="large" />}
            </IconButton>
          </Tooltip>

          <Tooltip title={muted ? "Включить озвучку ответов" : "Выключить озвучку ответов"}>
            <IconButton onClick={toggleMute} sx={roundButtonSx}>
              {muted ? <VolumeOffIcon fontSize="large" /> : <VolumeUpIcon fontSize="large" />}
            </IconButton>
          </Tooltip>
        </Stack>

        <Typography variant="body2" sx={{ color: "rgba(255,255,255,.80)", textAlign: "center" }}>
          Подскажите голосом или напишите справа. <br /> Горячие фразы над полем ввода.
        </Typography>
      </CardContent>
    </Card>
  );
});
