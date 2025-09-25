import { ChatStore } from "./stores/ChatStore";
import { Store } from "./types";

const wsUrl = import.meta.env.VITE_WS_URL as string;
export const store: Store = {
  ChatStore: new ChatStore(wsUrl),
};
    