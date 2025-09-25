import { observer } from "mobx-react-lite";
import { Box, Card, CardContent, Chip, IconButton, Paper, TextField, Typography, Stack, Tooltip } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import { useEffect, useRef, useState } from "react";
import { useStore } from "../../hooks/useStore";
import { TypingDots } from "../TypingDots";

const QUICK = [
  "Сформируй краткое резюме документа",
  "Подготовь план встречи на 30 минут",
  "Объясни код на простом языке",
  "Составь список задач на неделю",
];

export const ChatPanel = observer(() => {
  const { ChatStore } = useStore();
  const {
    connect, disconnect, messages, sendText, connected,
    recognizing, startDictation, stopDictation, setDictationListener,
  } = ChatStore;

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [text, setText] = useState("");

  useEffect(() => { connect(); return () => disconnect(); }, []);
  // авто-скролл
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length]);

  useEffect(() => {
    const h = () => inputRef.current?.focus();
    window.addEventListener("focus-chat-input", h as any);
    return () => window.removeEventListener("focus-chat-input", h as any);
  }, []);

  // диктовка → только подстановка в инпут
  useEffect(() => {
    setDictationListener((recognized) => setText(recognized));
    return () => setDictationListener(undefined);
  }, [setDictationListener]);

  const submit = () => {
    const t = text.trim();
    if (!t) return;
    sendText(t);
    setText("");
  };

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault(); submit();
    }
  };

  return (
    <Card variant="outlined" sx={{ height: { xs: "auto", md: "calc(100vh - 64px)" }, display: "flex", flexDirection: "column" }}>
      {/* Sticky header */}
      <CardContent sx={{ pb: 1, position: "sticky", top: 0, zIndex: 1, bgcolor: "background.paper", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack direction="row" alignItems="baseline" justifyContent="space-between">
          <Typography variant="h5">Avatar ChatBot 1.0</Typography>
          <Typography variant="caption" color={connected ? "success.main" : "error.main"}>
            {connected ? "Подключено" : "Отключено"}
          </Typography>
        </Stack>
      </CardContent>

      {/* История */}
      <Box ref={listRef} sx={{ px: 2, flex: 1, overflowY: "auto", pt: 1, pb: 1 }}>
        {messages.map((m) => {
          const me = m.role === "user";
          return (
            <Box key={m.id} sx={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", my: .75 }}>
              <Paper
                elevation={0}
                sx={{
                  px: 1.5, py: 1,
                  bgcolor: me ? "#E8F0FF" : "#F1F3F6",
                  color: "text.primary",
                  border: "1px solid rgba(10,14,18,0.06)",
                  borderRadius: 2,
                  maxWidth: "72%",
                }}
              >
                <Typography variant="body2" whiteSpace="pre-wrap">{m.text || <TypingDots />}</Typography>
              </Paper>
            </Box>
          );
        })}
      </Box>

      {/* Быстрые фразы */}
      <Box sx={{ px: 2, pt: 1, pb: 1, display: "flex", gap: 1, flexWrap: "wrap", borderTop: "1px dashed", borderColor: "divider" }}>
        {QUICK.map((q) => (
          <Chip key={q} label={q} onClick={() => setText(q)} onDoubleClick={() => sendText(q)} size="small" variant="outlined" />
        ))}
      </Box>

      {/* Инпут */}
      <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "divider", display: "flex", gap: 1, alignItems: "flex-end" }}>
        <Paper sx={{ flex: 1, display: "flex", alignItems: "flex-end", px: 2, py: 2, border: "1px solid rgba(10,14,18,0.08)" }}>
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
          />
          <Tooltip title={recognizing ? "Остановить диктовку" : "Диктовать текст"}>
            <IconButton sx={{ ml: 1 }} onClick={() => (recognizing ? stopDictation() : startDictation())}>
              {recognizing ? <MicOffIcon /> : <MicIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Отправить">
            <IconButton color="primary" onClick={submit}><SendIcon /></IconButton>
          </Tooltip>
        </Paper>
      </Box>
    </Card>
  );
});


