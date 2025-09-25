import { observer } from "mobx-react-lite";
import {
  Box, Card, CardContent, Chip, IconButton, Paper, TextField, Typography,
  Stack, Tooltip,
  Avatar
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import { useEffect, useRef, useState } from "react";
import { useStore } from "../../hooks/useStore";
import { TypingDots } from "../TypingDots/TypingDots";
import ChatRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";

const QUICK = [
  "Сформируй краткое резюме документа",
  "Подготовь план встречи на 30 минут",
  "Объясни код на простом языке",
  "Составь список задач на неделю",
];

export const ChatPanel = observer(() => {
  const { ChatStore } = useStore();
  const {
    init, dispose, messages, sendText, connected,
    recognizing, startDictation, stopDictation, setDictationListener,
  } = ChatStore;

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    init();
    return () => dispose();
  }, [init, dispose]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length]);

  useEffect(() => {
    const h = () => inputRef.current?.focus();
    window.addEventListener("focus-chat-input", h as any);
    return () => window.removeEventListener("focus-chat-input", h as any);
  }, []);

  useEffect(() => {
    setDictationListener((recognized /* text */, _isFinal) => setText(recognized));
    return () => setDictationListener(undefined);
  }, [setDictationListener]);

  const submit = () => {
    const t = text.trim();
    if (!t) return;
    sendText(t);
    setText("");
  };

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); submit(); }
  };

  return (
    <Card
      variant="outlined"
      sx={{ height: { xs: "auto", md: "calc(100vh - 64px)" }, display: "flex", flexDirection: "column" }}
    >
      {/* Шапка */}
      <CardContent
        sx={{
          pb: 1, position: "sticky", top: 0, zIndex: 1,
          bgcolor: "background.paper", borderBottom: "1px solid", borderColor: "divider"
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" alignItems="center" spacing={1.25}>
            <Avatar
              sx={{
                width: 28, height: 28,
                bgcolor: "primary.main",
                boxShadow: "0 6px 16px rgba(22,93,223,.25)"
              }}
            >
              <ChatRoundedIcon sx={{ color: "primary.contrastText", fontSize: 18 }} />
            </Avatar>
            <Typography variant="h5" fontWeight={800}>Чат</Typography>
          </Stack>

          {/* <Typography variant="caption" color={connected ? "success.main" : "error.main"}>
            {connected ? "Подключено" : "Отключено"}
          </Typography> */}
          <Typography variant="caption" color={"success.main"}>
            {"Подключено"}
          </Typography>
        </Stack>
      </CardContent>

      {/* История */}
      <Box ref={listRef} sx={{ px: 2, flex: 1, overflowY: "auto", pt: 1, pb: 1 }}>
        {messages.map((m) => {
          const me = m.role === "user";
          return (
            <Box key={m.id} sx={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", my: 0.75 }}>
              <Paper
                elevation={0}
                sx={{
                  px: 1.5, py: 1,
                  bgcolor: me ? "#E8F0FF" : "#F6F8FC",
                  color: "text.primary",
                  border: "1px solid rgba(10,14,18,0.06)",
                  borderRadius: 2,
                  maxWidth: "72%",
                }}
              >
                <Typography variant="body2" whiteSpace="pre-wrap">
                  {m.text || <TypingDots />}
                </Typography>
              </Paper>
            </Box>
          );
        })}
      </Box>

      {/* Быстрые фразы */}
      <Box sx={{ px: 2, pt: 1, pb: 1, display: "flex", gap: 1, flexWrap: "wrap", borderTop: "1px dashed", borderColor: "divider" }}>
        {QUICK.map((q) => (
          <Chip
            key={q}
            label={q}
            onClick={() => setText(q)}
            onDoubleClick={() => sendText(q)}
            size="small"
            variant="outlined"
            sx={{ borderRadius: 2 }}
          />
        ))}
      </Box>

      {/* Ввод: капсула + круглые кнопки */}
      <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "divider", display: "flex", gap: 1, alignItems: "flex-end" }}>
        <Paper
          sx={{
            flex: 1, display: "flex", alignItems: "flex-end", gap: 1.25,
            px: 2, py: 1.25, border: "1px solid rgba(10,14,18,0.08)",
            borderRadius: 9999, // капсула
          }}
        >
          <TextField
            inputRef={inputRef}
            placeholder="Спросите что-нибудь..."
            variant="standard"
            multiline
            minRows={1}
            maxRows={8}
            fullWidth
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKey}
            InputProps={{
              disableUnderline: true, // чистая капсула без подчеркивания
              sx: { px: 0.5, py: 0.5 },
            }}
          />

          {/* Круглая залитая кнопка диктовки */}
          <Tooltip title={recognizing ? "Остановить диктовку" : "Диктовать текст"}>
            <IconButton
              onClick={() => (recognizing ? stopDictation() : startDictation())}
              sx={{
                width: 40, height: 40, borderRadius: "50%",
                bgcolor: recognizing ? "warning.main" : "action.hover",
                color: recognizing ? "common.white" : "text.secondary",
                "&:hover": { bgcolor: recognizing ? "warning.dark" : "action.selected" },
              }}
            >
              {recognizing ? <MicOffIcon fontSize="small" /> : <MicIcon fontSize="small" />}
            </IconButton>
          </Tooltip>

          {/* Круглая залитая кнопка отправки */}
          <Tooltip title="Отправить">
            <IconButton
              color="primary"
              onClick={submit}
              sx={{
                width: 44, height: 44, borderRadius: "50%",
                bgcolor: "primary.main", color: "primary.contrastText",
                boxShadow: 1, "&:hover": { bgcolor: "primary.dark" }
              }}
            >
              <SendIcon />
            </IconButton>
          </Tooltip>
        </Paper>
      </Box>
    </Card>
  );
});
