type Listener = (speaking: boolean) => void;

class TTS {
  private q: { id: string; text: string; lang: string }[] = [];
  private speaking = false;
  private listener?: Listener;

  onChange(cb: Listener) { this.listener = cb; }

  isSpeaking() { return this.speaking; }

  speak(text: string, id = crypto.randomUUID(), lang = "ru-RU") {
    this.q.push({ id, text, lang });
    this.tick();
  }

  stop() {
    window.speechSynthesis.cancel();
    this.q = [];
    this.setSpeaking(false);
  }

  private setSpeaking(v: boolean) {
    this.speaking = v;
    this.listener?.(v);
  }

  private tick() {
    if (this.speaking || this.q.length === 0) return;
    const job = this.q.shift()!;
    const u = new SpeechSynthesisUtterance(job.text);
    u.lang = job.lang;
    u.onstart = () => this.setSpeaking(true);
    u.onend = () => { this.setSpeaking(false); this.tick(); };
    u.onerror = () => { this.setSpeaking(false); this.tick(); };
    this.setSpeaking(true);
    window.speechSynthesis.speak(u);
  }
}

export const tts = new TTS();
