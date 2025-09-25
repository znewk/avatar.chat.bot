import { makeAutoObservable, runInAction } from "mobx";
import { ChatSocket } from "../../libs/chatSocket";
import { tts } from "../../libs/tts";
import { SpeechRecognition, SpeechRecognitionEvent } from "../../models/web-speech";

// --- типы Web Speech API (чтобы TS не ругался)
type SpeechRecognitionConstructor = new () => SpeechRecognition;
declare global {
  interface Window {
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
    SpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export type ChatMessage = { id: string; role: "user" | "assistant" | "system"; text: string };

export class ChatStore {
  messages: ChatMessage[] = [];
  connected = false;

  muted = false;
  speaking = false;
  recognizing = false;

  private recognition?: SpeechRecognition;
  private dictationListener?: (text: string, isFinal: boolean) => void;
  private dictationManualStop = false;

  private socket?: ChatSocket;
  private wsUrl: string;


  constructor(wsUrl: string) {
    this.wsUrl = wsUrl;
    makeAutoObservable(this, {}, { autoBind: true });

    tts.onChange((v) => runInAction(() => (this.speaking = v)));
  }

  // === WS ===
  connect() {
    if (this.socket) return;
    const token = localStorage.getItem("token") ?? undefined;
    this.socket = new ChatSocket(this.wsUrl, {
      onOpen: () => runInAction(() => (this.connected = true)),
      onClose: () => runInAction(() => (this.connected = false)),
      onMessage: this.handleSocketMessage,
      onError: (e) => console.error("[WS]", e),
    });
    this.socket.connect(token);
  }
  disconnect() {
    this.socket?.close();
    this.socket = undefined;
    this.connected = false;
  }

  private handleSocketMessage(msg: any) {
    if (msg.type === "ready") return;
    if (msg.type === "message") {
      const m: ChatMessage = { id: msg.id ?? crypto.randomUUID(), role: msg.role ?? "assistant", text: msg.text ?? "" };
      runInAction(() => this.messages.push(m));
      if (!this.muted && m.role === "assistant" && m.text) tts.speak(m.text);
    }
  }

  sendText(text: string) {
    const id = crypto.randomUUID();
    runInAction(() => this.messages.push({ id, role: "user", text }));
    this.socket?.send({ type: "text", text });
  }

  // === Mute ===
  toggleMute() { this.muted = !this.muted; if (this.muted) tts.stop(); }

  // === Dictation (speech-to-text в браузере) ===
  setDictationListener(cb?: (text: string, isFinal: boolean) => void) {
    this.dictationListener = cb;
  }

  private ensureRecognition(): SpeechRecognition | null {
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) { console.warn("SpeechRecognition не поддерживается"); return null; }
    const rec = new Ctor();
    rec.lang = "ru-RU";
    rec.interimResults = true;
    rec.continuous = true;
    rec.maxAlternatives = 1;
    return rec;
  }

  startDictation() {
    if (this.recognizing) return;
    const rec = this.ensureRecognition();
    if (!rec) return;

    this.dictationManualStop = false;
    this.recognition = rec;

    rec.onstart = () => { this.recognizing = true; };
    rec.onerror = () => { this.recognizing = false; };
    rec.onend = () => {
      this.recognizing = false;
      // авто-перезапуск, если пользователь не нажал «Стоп диктовка»
      if (!this.dictationManualStop) {
        try { rec.start(); } catch { }
      }
    };
    rec.onresult = (ev: SpeechRecognitionEvent) => {
      const res = ev.results[ev.results.length - 1];
      const text = res?.[0]?.transcript ?? "";
      this.dictationListener?.(text, res.isFinal);
    };

    try { rec.start(); } catch { }
  }

  stopDictation() {
    this.dictationManualStop = true;
    if (!this.recognizing) return;
    try { this.recognition?.stop(); } catch { }
  }

}
