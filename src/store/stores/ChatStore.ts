import { makeAutoObservable, runInAction } from "mobx";
import { tts } from "../../libs/tts";
import { SpeechRecognition, SpeechRecognitionEvent } from "../../models/web-speech";
import { ChatApi, ChatMessageDto } from "../../api/ChatApi";

type SpeechRecognitionConstructor = new () => SpeechRecognition;
declare global {
  interface Window {
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
    SpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export type ChatMessage = { id: string; role: "user" | "assistant" | "system"; text: string };

export class ChatStore {
  // UI / данные
  messages: ChatMessage[] = [];
  connected = false;          // идёт ли активный лонг-пулл
  chatId?: string;
  cursor?: string;

  // озвучка/диктовка
  muted = false;
  speaking = false;
  recognizing = false;

  // dictation
  private recognition?: SpeechRecognition;
  private dictationListener?: (text: string, isFinal: boolean) => void;
  private dictationManualStop = false;

  // long-poll управление
  private pollAbort?: AbortController;
  private backoffMs = 1000;   // экспоненциальный бэкофф при ошибках
  private maxBackoffMs = 15000;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
    tts.onChange((v) => runInAction(() => (this.speaking = v)));

    // Необязательно, но удобно: ставим на паузу в фоне
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this.stopPolling();
        else if (this.chatId) this.startPolling();
      });
    }
  }

  // === Жизненный цикл ===
  async init() {
    if (this.chatId) return;
    const { data } = await ChatApi.createChat();
    runInAction(() => {
      this.chatId = data.chatId;
      this.messages = [];
      this.cursor = undefined;
    });
    this.startPolling();
  }

  dispose() {
    this.stopPolling();
  }

  // === Лонг-пулл ===
  startPolling() {
    if (!this.chatId || this.pollAbort) return;
    this.pollAbort = new AbortController();
    this.connected = true;
    this.loopPoll(this.pollAbort.signal);
  }

  stopPolling() {
    this.pollAbort?.abort();
    this.pollAbort = undefined;
    this.connected = false;
  }

  private async loopPoll(signal: AbortSignal) {
    while (!signal.aborted && this.chatId) {
      try {
        const { data } = await ChatApi.poll(this.chatId, this.cursor, 30000, signal);
        if (signal.aborted) break;

        if (data?.events?.length) {
          const newMsgs = data.events.map(this.dtoToMessage);
          runInAction(() => {
            this.messages.push(...newMsgs);
          });
          // Озвучка только ассистента
          for (const m of data.events) {
            if (!this.muted && m.role === "assistant" && m.text) tts.speak(m.text);
          }
        }
        runInAction(() => {
          this.cursor = data?.cursor ?? this.cursor;
          this.backoffMs = 1000; // сбросить бэкофф при успехе
        });
        // и сразу следующая итерация (сервер сам держит соединение до 30с)
        continue;
      } catch (err: any) {
        if (signal.aborted) break;
        // сеть/сервер: подождём и попробуем снова
        await this.delay(this.backoffMs);
        this.backoffMs = Math.min(this.backoffMs * 2, this.maxBackoffMs);
      }
    }
    runInAction(() => (this.connected = false));
  }

  private delay(ms: number) {
    return new Promise((res) => setTimeout(res, ms));
  }

  private dtoToMessage(dto: ChatMessageDto): ChatMessage {
    return { id: dto.id, role: dto.role, text: dto.text };
  }

  // === Отправка текста ===
  async sendText(text: string) {
    if (!text.trim()) return;
    if (!this.chatId) await this.init();

    const id = crypto.randomUUID();
    runInAction(() => this.messages.push({ id, role: "user", text }));

    try {
      await ChatApi.sendMessage(this.chatId!, { role: "user", text });
      // Ответ ассистента придёт через poll; ничего больше не делаем.
    } catch (e) {
      // можно пометить сообщение как ошибочное, если нужно
      // тут для простоты ничего не делаем
    }

    // убедимся, что polling активен
    if (!this.connected) this.startPolling();
  }

  // === Mute ===
  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) tts.stop();
  }

  // === Dictation (Web Speech API) ===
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
      if (!this.dictationManualStop) {
        try { rec.start(); } catch {}
      }
    };
    rec.onresult = (ev: SpeechRecognitionEvent) => {
      const res = ev.results[ev.results.length - 1];
      const text = res?.[0]?.transcript ?? "";
      this.dictationListener?.(text, res.isFinal);
    };

    try { rec.start(); } catch {}
  }

  stopDictation() {
    this.dictationManualStop = true;
    if (!this.recognizing) return;
    try { this.recognition?.stop(); } catch {}
  }
}
