type Handlers = {
  onOpen?: () => void;
  onClose?: (ev?: CloseEvent) => void;
  onMessage?: (msg: any) => void;
  onError?: (e: any) => void;
};

export class ChatSocket {
  private ws?: WebSocket;
  private url: string;
  private token?: string;
  private hb?: number;
  private reconnectTimer?: number;
  private handlers: Handlers;
  private outbox: any[] = []; // очередь на отправку
  private manuallyClosed = false;

  constructor(url: string, handlers: Handlers = {}) {
    this.url = url;
    this.handlers = handlers;
  }

  connect(token?: string) {
    this.token = token;
    this.manuallyClosed = false;
    console.log("[WS] connecting to", this.url);
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      console.log("[WS] OPEN");
      this.handlers.onOpen?.();
      if (this.token) this._rawSend({ type: "auth", token: this.token });
      // флешим очередь
      if (this.outbox.length) {
        console.log("[WS] flushing outbox", this.outbox.length);
        this.outbox.forEach((m) => this._rawSend(m));
        this.outbox = [];
      }
      // heartbeat
      this.startHeartbeat();
    };

    this.ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        // console.log("[WS] <-", msg);
        this.handlers.onMessage?.(msg);
      } catch (err) {
        console.error("[WS] parse error", err);
        this.handlers.onError?.(err);
      }
    };

    this.ws.onerror = (e) => {
      console.error("[WS] ERROR", e);
      this.handlers.onError?.(e);
    };

    this.ws.onclose = (ev) => {
      console.warn("[WS] CLOSE", ev.code, ev.reason);
      this.stopHeartbeat();
      this.handlers.onClose?.(ev as any);
      if (!this.manuallyClosed) this.scheduleReconnect();
    };
  }

  private scheduleReconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = window.setTimeout(() => {
      console.log("[WS] reconnecting…");
      this.connect(this.token);
    }, 1500);
  }

  private startHeartbeat() {
    this.stopHeartbeat();
    this.hb = window.setInterval(() => this._rawSend({ type: "ping" }), 20_000);
  }
  private stopHeartbeat() {
    if (this.hb) clearInterval(this.hb);
    this.hb = undefined;
  }

  // публичная отправка: кладём в очередь, если не OPEN
  send(obj: any) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.log("[WS] queueing (not open)", obj);
      this.outbox.push(obj);
      return;
    }
    this._rawSend(obj);
  }

  // фактическая отправка
  private _rawSend(obj: any) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    // console.log("[WS] ->", obj);
    this.ws.send(JSON.stringify(obj));
  }

  close() {
    this.manuallyClosed = true;
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.stopHeartbeat();
    this.ws?.close();
    this.ws = undefined;
  }
}
